<script setup lang="ts">
import { ref } from 'vue'
import CodePanel from '@/components/CodePanel.vue'

const articleContent = ref(`# Vue 3 入门指南

Vue 3 是一个渐进式 JavaScript 框架...

## Composition API

Composition API 是 Vue 3 的核心特性之一...`)

const summary = ref('')
const isGenerating = ref(false)
const activeAction = ref<string | null>(null)

const actions = [
  { id: 'polish', label: '润色全文', icon: '✨' },
  { id: 'summary', label: '生成摘要', icon: '📝' },
  { id: 'format', label: '优化排版', icon: '📐' },
]

async function handleAction(actionId: string) {
  if (isGenerating.value) return
  
  activeAction.value = actionId
  isGenerating.value = true
  
  if (actionId === 'summary') {
    summary.value = ''
    const text = '这篇文章介绍了 Vue 3 的核心特性，包括 Composition API 的使用方法和最佳实践，适合有一定 Vue 2 基础的开发者阅读。'
    
    for (let i = 0; i < text.length; i++) {
      await new Promise(r => setTimeout(r, 30))
      summary.value += text[i]
    }
  } else {
    await new Promise(r => setTimeout(r, 1500))
  }
  
  isGenerating.value = false
  activeAction.value = null
}

const codeExample = `// AI 辅助写作 - 生成摘要
async function generateSummary() {
  summaryLoading.value = true
  let summary = ''
  
  const systemPrompt = \`你是一个专业的写作助手。
请为文章生成一段简洁的摘要，100-150字。\`
  
  const userPrompt = \`请为以下文章生成摘要：
\${article.value.content}\`
  
  await streamChat(
    [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
    (chunk) => {
      summary += chunk
      // 实时更新摘要输入框
      article.value.summary = summary
    },
    () => {
      summaryLoading.value = false
    }
  )
}

// AI 快捷操作
const aiQuickActions = [
  { label: '润色全文', action: 'polish' },
  { label: '生成摘要', action: 'summary' },
  { label: '查资料', action: 'research' },
  { label: '优化排版', action: 'format' },
]

async function handleAIAction(action: string) {
  let prompt = ''
  
  switch (action) {
    case 'polish':
      prompt = \`请润色以下文章：\${content}\`
      break
    case 'format':
      prompt = \`请优化排版：\${content}\`
      break
  }
  
  await sendAIMessage(prompt)
}`
</script>

<template>
  <div class="ai-writing-demo">
    <div class="preview-section">
      <div class="editor-container">
        <div class="editor-header">
          <span class="editor-title">📝 文章编辑器</span>
          <div class="ai-actions">
            <button 
              v-for="action in actions"
              :key="action.id"
              class="action-btn"
              :class="{ active: activeAction === action.id }"
              @click="handleAction(action.id)"
              :disabled="isGenerating"
            >
              <span>{{ action.icon }}</span>
              <span>{{ action.label }}</span>
              <span v-if="activeAction === action.id" class="loading">...</span>
            </button>
          </div>
        </div>

        <div class="editor-body">
          <div class="editor-main">
            <textarea v-model="articleContent" placeholder="开始写作..."></textarea>
          </div>
          
          <div class="editor-sidebar">
            <div class="sidebar-section">
              <label>文章摘要</label>
              <div class="summary-box">
                <span v-if="summary">{{ summary }}</span>
                <span v-else class="placeholder">点击"生成摘要"自动生成</span>
                <span v-if="activeAction === 'summary'" class="cursor">|</span>
              </div>
            </div>
            
            <div class="sidebar-section">
              <label>AI 助手</label>
              <div class="ai-chat-mini">
                <div class="chat-bubble">
                  <span class="bot-icon">🤖</span>
                  <p>我可以帮你润色文章、生成摘要、优化排版。有什么需要帮助的吗？</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="workflow">
        <div class="workflow-step">
          <div class="step-icon">1</div>
          <div class="step-content">
            <strong>撰写内容</strong>
            <p>使用 Markdown 编辑器</p>
          </div>
        </div>
        <div class="workflow-arrow">→</div>
        <div class="workflow-step">
          <div class="step-icon">2</div>
          <div class="step-content">
            <strong>AI 辅助</strong>
            <p>润色、摘要、排版</p>
          </div>
        </div>
        <div class="workflow-arrow">→</div>
        <div class="workflow-step">
          <div class="step-icon">3</div>
          <div class="step-content">
            <strong>发布文章</strong>
            <p>一键发布到博客</p>
          </div>
        </div>
      </div>
    </div>

    <div class="code-section">
      <CodePanel 
        :code="codeExample"
        filename="ArticleEditor.vue"
        language="typescript"
      />
    </div>
  </div>
</template>

<style scoped>
.ai-writing-demo {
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

.editor-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: #1a1a2e;
  border: 1px solid var(--glass-border);
  border-radius: 0.5rem;
  overflow: hidden;
  min-height: 0;
}

.editor-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.4rem 0.6rem;
  background: rgba(0, 0, 0, 0.3);
  border-bottom: 1px solid var(--glass-border);
}

.editor-title { color: var(--text-primary); font-size: 0.7rem; font-weight: 500; }

.ai-actions { display: flex; gap: 0.3rem; }

.action-btn {
  display: flex;
  align-items: center;
  gap: 0.2rem;
  padding: 0.3rem 0.5rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--glass-border);
  border-radius: 0.25rem;
  color: var(--text-secondary);
  font-size: 0.6rem;
  cursor: pointer;
}

.action-btn:hover:not(:disabled) { background: rgba(59, 130, 246, 0.2); color: var(--text-primary); }
.action-btn.active { background: rgba(59, 130, 246, 0.3); border-color: var(--accent); }
.action-btn:disabled { opacity: 0.5; }
.loading { animation: pulse 1s infinite; }
@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }

.editor-body { flex: 1; display: grid; grid-template-columns: 1fr 140px; min-height: 0; }
.editor-main { border-right: 1px solid var(--glass-border); }
.editor-main textarea {
  width: 100%;
  height: 100%;
  padding: 0.5rem;
  background: transparent;
  border: none;
  color: var(--text-primary);
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.65rem;
  line-height: 1.5;
  resize: none;
}
.editor-main textarea:focus { outline: none; }

.editor-sidebar { padding: 0.5rem; display: flex; flex-direction: column; gap: 0.5rem; overflow-y: auto; }
.sidebar-section label { display: block; font-size: 0.55rem; color: var(--text-secondary); text-transform: uppercase; margin-bottom: 0.25rem; }
.summary-box { padding: 0.4rem; background: rgba(255, 255, 255, 0.03); border: 1px solid var(--glass-border); border-radius: 0.3rem; font-size: 0.6rem; color: var(--text-primary); line-height: 1.4; min-height: 40px; }
.summary-box .placeholder { color: var(--text-secondary); }
.cursor { animation: blink 1s infinite; color: var(--accent); }
@keyframes blink { 0%, 50% { opacity: 1; } 51%, 100% { opacity: 0; } }

.ai-chat-mini { padding: 0.4rem; background: rgba(255, 255, 255, 0.03); border: 1px solid var(--glass-border); border-radius: 0.3rem; }
.chat-bubble { display: flex; gap: 0.3rem; }
.bot-icon { font-size: 0.8rem; }
.chat-bubble p { font-size: 0.55rem; color: var(--text-secondary); margin: 0; line-height: 1.3; }

.workflow {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.5rem;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 0.4rem;
}

.workflow-step { display: flex; align-items: center; gap: 0.4rem; }
.step-icon { width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; background: var(--accent); border-radius: 50%; color: white; font-size: 0.6rem; font-weight: 600; }
.step-content strong { display: block; color: var(--text-primary); font-size: 0.6rem; }
.step-content p { color: var(--text-secondary); font-size: 0.5rem; margin: 0; }
.workflow-arrow { color: var(--text-secondary); font-size: 0.9rem; }

.code-section { height: 100%; overflow: hidden; }
</style>
