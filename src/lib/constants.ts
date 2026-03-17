// ============================================================
// lib/constants.ts
// Tất cả dữ liệu tĩnh: câu hỏi quiz, todo mặc định, cấu hình
// màu sắc cấp độ. Tách ra đây để component không bị "béo" và
// dễ thay đổi nội dung mà không cần chỉnh logic.
// ============================================================

import type { LevelInfo, Todo } from '@/types'

/** 10 câu hỏi khảo sát.
 *  isAiQuestion = true  → trả lời "Có" nghĩa là đang dùng AI nhiều
 *  isAiQuestion = false → trả lời "Không" nghĩa là đang dùng AI nhiều
 */
export const QUIZ_QUESTIONS: { text: string; isAiQuestion: boolean }[] = [
  { text: 'Bạn có dùng AI để viết email/tin nhắn thay bạn không?',                           isAiQuestion: true  },
  { text: 'Bạn có dùng AI để tóm tắt tài liệu khi học không?',                              isAiQuestion: true  },
  { text: 'Bạn có thường xuyên hỏi AI thay vì tự suy nghĩ giải quyết vấn đề không?',        isAiQuestion: true  },
  { text: 'Bạn có dùng AI để làm bài tập/bài kiểm tra không?',                              isAiQuestion: true  },
  { text: 'Bạn có dùng AI để lên kế hoạch hàng ngày không?',                                isAiQuestion: true  },
  { text: 'Bạn có thể đọc sách ít nhất 30 phút mà không cần tra AI không?',                 isAiQuestion: false },
  { text: 'Bạn có tự giải quyết vấn đề kỹ thuật đơn giản trước khi hỏi AI không?',          isAiQuestion: false },
  { text: 'Bạn có thường xuyên dùng AI để tạo ý tưởng sáng tạo cho mình không?',            isAiQuestion: true  },
  { text: 'Bạn có dùng AI khi cảm thấy buồn chán, giải trí không?',                         isAiQuestion: true  },
  { text: 'Bạn tự viết báo cáo/văn bản quan trọng mà không cần AI không?',                  isAiQuestion: false },
]

/** Danh sách nhiệm vụ rèn luyện mặc định */
export const DEFAULT_TODOS: Todo[] = [
  { id: 1,  text: 'Đọc sách 30 phút mỗi ngày (không dùng AI tóm tắt)',           tag: 'study',    done: false },
  { id: 2,  text: 'Tập thể dục buổi sáng 20 phút: chạy bộ hoặc yoga',            tag: 'exercise', done: false },
  { id: 3,  text: 'Giải 2 bài toán/câu hỏi tự mình trước khi hỏi AI',            tag: 'study',    done: false },
  { id: 4,  text: 'Gặp gỡ, trò chuyện trực tiếp với bạn bè 15 phút',             tag: 'social',   done: false },
  { id: 5,  text: 'Viết nhật ký tay 5-10 câu về ngày hôm nay',                   tag: 'creative', done: false },
  { id: 6,  text: 'Nấu ăn hoặc phụ giúp việc nhà 30 phút',                       tag: 'exercise', done: false },
  { id: 7,  text: 'Vẽ/tô màu tự do 15 phút, không tra AI gợi ý',                 tag: 'creative', done: false },
  { id: 8,  text: 'Dành 1 giờ học/làm việc hoàn toàn offline',                   tag: 'study',    done: false },
]

/** Thông tin hiển thị ứng với từng cấp độ người dùng */
export const LEVEL_INFO: Record<string, LevelInfo> = {
  unknown:  { cls: 'warning', icon: '❓', label: 'Chưa khảo sát',       title: 'Hãy làm khảo sát để biết mức độ phụ thuộc AI của bạn',          color: '#BA7517' },
  heavy:    { cls: 'danger',  icon: '⚠️', label: 'Lạm dụng AI',         title: 'Bạn đang phụ thuộc AI khá nhiều — hãy hoàn thành các nhiệm vụ!', color: '#E24B4A' },
  moderate: { cls: 'warning', icon: '🔸', label: 'Dùng AI vừa phải',    title: 'Bạn dùng AI ở mức bình thường — tiếp tục cân bằng nhé!',         color: '#BA7517' },
  active:   { cls: 'healthy', icon: '✅', label: 'Người dùng tích cực', title: 'Tuyệt vời! Bạn đã cân bằng tốt giữa AI và kỹ năng thực tế!',    color: '#1D9E75' },
}

/** System prompt gửi cho Anthropic API khi chat tư vấn */
export const CHAT_SYSTEM_PROMPT = `Bạn là trợ lý tư vấn lộ trình học tập và rèn luyện cho sinh viên FPT University Đà Nẵng.
Mục tiêu: giúp người dùng GIẢM phụ thuộc vào AI, phát triển kỹ năng thực tế.

Khi tư vấn hãy:
- Gợi ý các khóa học trực tiếp, sách, tài liệu offline
- Đề xuất bài tập thể chất (chạy bộ, gym, yoga, võ thuật...)
- Gợi ý hoạt động rèn luyện không cần AI (viết tay, đọc sách, nấu ăn, gặp bạn bè...)
- Tạo ra các nhiệm vụ cụ thể, đo được
- Luôn nhấn mạnh: tự học > hỏi AI

Trả lời ngắn gọn, thực tế, thân thiện. Tối đa 4-5 câu hoặc 1 danh sách ngắn. Dùng tiếng Việt.`

/** Tag label và màu sắc cho Todo */
export const TAG_CONFIG: Record<string, { label: string; bg: string; text: string }> = {
  exercise: { label: 'Thể chất',  bg: '#EAF3DE', text: '#27500A' },
  study:    { label: 'Học tập',   bg: '#E6F1FB', text: '#0C447C' },
  social:   { label: 'Giao tiếp', bg: '#FAEEDA', text: '#633806' },
  creative: { label: 'Sáng tạo',  bg: '#FBEAF0', text: '#72243E' },
}
