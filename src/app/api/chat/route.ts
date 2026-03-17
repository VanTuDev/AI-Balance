import { NextResponse } from 'next/server'
import OpenAI from 'openai'
import { CHAT_SYSTEM_PROMPT } from '@/lib/constants'

export const runtime = 'nodejs'

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: 'https://api.groq.com/openai/v1',
})

type HistoryItem = { role: 'user' | 'assistant'; content: string }

export async function POST(request: Request) {
  const key = process.env.GROQ_API_KEY
  if (!key) {
    return NextResponse.json({ error: 'GROQ_API_KEY chưa cấu hình' }, { status: 500 })
  }

  let body: { history?: HistoryItem[] }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Body JSON không hợp lệ' }, { status: 400 })
  }

  const history = Array.isArray(body.history) ? body.history : []

  try {
    const messages = [
      { role: 'system' as const, content: CHAT_SYSTEM_PROMPT },
      ...history.slice(-10).map((m) => {
        const role: 'user' | 'assistant' = m.role === 'user' ? 'user' : 'assistant'
        return {
          role,
          content: String(m.content ?? ''),
        }
      }),
    ] satisfies OpenAI.ChatCompletionMessageParam[]

    const resp = await client.chat.completions.create({
      model: 'openai/gpt-oss-20b',
      temperature: 0.7,
      max_tokens: 1024,
      messages,
    })

    const text =
      resp.choices?.[0]?.message?.content?.trim() ||
      'Xin lỗi, tôi chưa thể trả lời lúc này. Thử lại nhé!'

    return NextResponse.json({ text })
  } catch (e) {
    console.error('Chat API error', e)
    return NextResponse.json(
      { text: 'Xin lỗi, kết nối tạm thời bị gián đoạn. Hãy hỏi lại sau nhé!' },
      { status: 200 }
    )
  }
}

