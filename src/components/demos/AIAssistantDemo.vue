<script setup lang="ts">
import { ref, nextTick } from 'vue'
import CodePanel from '@/components/CodePanel.vue'

interface Message {
  role: 'user' | 'assistant'
  content: string
  isStreaming?: boolean
}

const messages = ref<Message[]>([])
const inputValue = ref('')
const isStreaming = ref(false)
const messagesRef = ref<HTMLElement | null>(null)

// 模拟流式输出
async function simulateStream(text: string) {
  isStreaming.value = true
  messages.value.push({ role: 'assistant', content: '', isStreaming: true })
  const msgIndex = messages.value.length - 1
  const msg = messages.value[msgIndex]
  
  for (let i = 0; i < text.length; i++) {
    await new Promise(r => setTimeout(r, 30))
    if (msg) msg.content += text[i]
    scrollToBottom()
  }
  
  if (msg) msg.isStreaming = false
  isStreaming.value = false
}

function scrollToBottom() {
  nextTick(() => {
    if (messagesRef.value) {
      messagesRef.value.scrollTop = messagesRef.value.scrollHeight
    }
  })
}

async function sendMessage() {
  if (!inputValue.value.trim() || isStreaming.value) return
  
  messages.value.push({ role: 'user', content: inputValue.value })
  const userMsg = inputValue.value
  inputValue.value = ''
  scrollToBottom()
  
  // 模拟 AI 响应
  await new Promise(r => setTimeout(r, 500))
  
  const responses: Record<string, string> = {
    '推荐': '根据你的兴趣，我推荐以下文章：\n\n📝 [Vue 3 Composition API 入门](/blog/vue3-composition)\n📝 [GSAP 动画实战指南](/blog/gsap-guide)\n📝 [TypeScript 类型体操](/blog/typescript-types)',
    '学习': '我可以帮你制定学习计划！请告诉我你想学习什么主题，我会为你生成：\n\n1. 📚 学习指南\n2. ❓ 知识测验\n3. 🎴 复习闪卡',
    'default': '你好！我是博客 AI 助手，可以帮你：\n\n• 推荐相关文章\n• 解答技术问题\n• 生成学习计划\n\n有什么我可以帮助你的吗？'
  }
  
  let response: string = responses['default'] || ''
  if (userMsg.includes('推荐') || userMsg.includes('文章')) {
    response = responses['推荐'] || response
  } else if (userMsg.includes('学习') || userMsg.includes('学')) {
    response = responses['学习'] || response
  }
  
  await simulateStream(response)
}

const codeExample = `// AI 流式输出实现 (SSE)
export async function streamChat(
  messages: ChatMessage[],
  onChunk: (chunk: string) => void,
  onComplete: () => void
) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Authorization': \`Bearer \${apiKey}\` },
    body: JSON.stringify({ ...body, stream: true }),
  })

  const reader = response.body?.getReader()
  const decoder = new TextDecoder()
  let buffer = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) { onComplete(); break }

    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split('\\n')
    buffer = lines.pop() || ''

    for (const line of lines) {
      if (line.startsWith('data: ')) {
        const chunk = JSON.parse(line.slice(6))
        const content = chunk.choices[0]?.delta?.content
        if (content) onChunk(content)
      }
    }
  }
}

// 使用示例
await streamChat(
  messages,
  (chunk) => {
    // 实时更新 UI
    currentMessage.value += chunk
  },
  () => {
    // 完成回调
    isStreaming.value = false
  }
)`
</script>

<template>
  <div class="ai-assistant-demo">
    <div class="preview-section">
      <div class="chat-container">
        <div class="chat-header">
          <div class="header-info">
            <span class="bot-icon">🤖</span>
            <div>
              <strong>AI 助手</strong>
              <span class="status">{{ isStreaming ? '正在输入...' : '在线' }}</span>
            </div>
          </div>
        </div>

        <div ref="messagesRef" class="chat-messages">
          <div class="welcome-msg">
            <p>👋 你好！试试输入"推荐文章"或"学习Vue"</p>
          </div>
          
          <div 
            v-for="(msg, index) in messages" 
            :key="index"
            class="message"
            :class="msg.role"
          >
            <div class="msg-avatar">
              {{ msg.role === 'user' ? '👤' : '🤖' }}
            </div>
            <div class="msg-content">
              <pre>{{ msg.content }}<span v-if="msg.isStreaming" class="cursor">|</span></pre>
            </div>
          </div>
        </div>

        <div class="chat-input">
          <input 
            v-model="inputValue"
            @keydown.enter="sendMessage"
            placeholder="输入消息..."
            :disabled="isStreaming"
          />
          <button @click="sendMessage" :disabled="isStreaming || !inputValue.trim()">
            发送
          </button>
        </div>
      </div>

      <div class="feature-list">
        <div class="feature">
          <span class="feature-icon">⚡</span>
          <div>
            <strong>流式输出</strong>
            <p>SSE 实时显示，无需等待完整响应</p>
          </div>
        </div>
        <div class="feature">
          <span class="feature-icon">🔗</span>
          <div>
            <strong>文章链接</strong>
            <p>AI 推荐的文章可直接点击跳转</p>
          </div>
        </div>
        <div class="feature">
          <span class="feature-icon">💬</span>
          <div>
            <strong>上下文记忆</strong>
            <p>保持对话历史，理解上下文</p>
          </div>
        </div>
      </div>
    </div>

    <div class="code-section">
      <CodePanel 
        :code="codeExample"
        filename="llm.service.ts"
        language="typescript"
      />
    </div>
  </div>
</template>

<style scoped>
.ai-assistant-demo {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
  height: 100%;
  padding: 0.75rem;
}

.preview-section {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.chat-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 0.5rem;
  overflow: hidden;
  min-height: 0;
}

.chat-header {
  padding: 0.5rem 0.75rem;
  border-bottom: 1px solid var(--glass-border);
  background: rgba(0, 0, 0, 0.2);
}

.header-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.bot-icon { font-size: 1.1rem; }
.header-info strong { color: var(--text-primary); display: block; font-size: 0.75rem; }
.status { font-size: 0.6rem; color: #10b981; }

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 0.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.welcome-msg {
  text-align: center;
  padding: 0.5rem;
  color: var(--text-secondary);
  font-size: 0.7rem;
}

.message {
  display: flex;
  gap: 0.5rem;
  max-width: 85%;
}

.message.user {
  align-self: flex-end;
  flex-direction: row-reverse;
}

.msg-avatar {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  flex-shrink: 0;
  font-size: 0.75rem;
}

.msg-content {
  padding: 0.4rem 0.6rem;
  border-radius: 0.5rem;
  font-size: 0.7rem;
}

.msg-content pre {
  margin: 0;
  white-space: pre-wrap;
  font-family: inherit;
  line-height: 1.4;
}

.message.user .msg-content {
  background: var(--accent);
  color: white;
  border-bottom-right-radius: 2px;
}

.message.assistant .msg-content {
  background: rgba(255, 255, 255, 0.1);
  color: var(--text-primary);
  border-bottom-left-radius: 2px;
}

.cursor { animation: blink 1s infinite; color: var(--accent); }
@keyframes blink { 0%, 50% { opacity: 1; } 51%, 100% { opacity: 0; } }

.chat-input {
  display: flex;
  gap: 0.35rem;
  padding: 0.5rem;
  border-top: 1px solid var(--glass-border);
}

.chat-input input {
  flex: 1;
  padding: 0.4rem 0.6rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--glass-border);
  border-radius: 0.3rem;
  color: var(--text-primary);
  font-size: 0.7rem;
}

.chat-input input:focus { outline: none; border-color: var(--accent); }

.chat-input button {
  padding: 0.4rem 0.75rem;
  background: var(--accent);
  border: none;
  border-radius: 0.3rem;
  color: white;
  font-size: 0.7rem;
  cursor: pointer;
}

.chat-input button:disabled { opacity: 0.5; }

.feature-list { display: flex; gap: 0.4rem; }

.feature {
  flex: 1;
  display: flex;
  align-items: flex-start;
  gap: 0.4rem;
  padding: 0.4rem;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 0.35rem;
}

.feature-icon { font-size: 0.9rem; }
.feature strong { color: var(--text-primary); font-size: 0.6rem; display: block; margin-bottom: 0.1rem; }
.feature p { color: var(--text-secondary); font-size: 0.5rem; margin: 0; }

.code-section { height: 100%; overflow: hidden; }
</style>
