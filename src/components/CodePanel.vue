<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { codeToHtml } from 'shiki'

const props = defineProps<{
  code: string
  language: string
  filename?: string
  highlights?: number[]
}>()

const highlightedCode = ref('')
const copied = ref(false)

async function highlight() {
  try {
    highlightedCode.value = await codeToHtml(props.code, {
      lang: props.language,
      theme: 'github-dark',
    })
  } catch {
    highlightedCode.value = `<pre><code>${escapeHtml(props.code)}</code></pre>`
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

async function copyCode() {
  try {
    await navigator.clipboard.writeText(props.code)
    copied.value = true
    setTimeout(() => { copied.value = false }, 2000)
  } catch (e) {
    console.error('Copy failed:', e)
  }
}

onMounted(highlight)
watch(() => props.code, highlight)
</script>

<template>
  <div class="code-panel">
    <div class="code-header">
      <div class="file-info">
        <span v-if="filename" class="filename">{{ filename }}</span>
        <span class="language">{{ language }}</span>
      </div>
      <button class="copy-btn" @click="copyCode" :title="copied ? '已复制!' : '复制代码'">
        <svg v-if="!copied" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
        </svg>
        <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </button>
    </div>
    <div class="code-content" v-html="highlightedCode"></div>
  </div>
</template>

<style scoped>
.code-panel {
  display: flex;
  flex-direction: column;
  background: #0d1117;
  border: 1px solid var(--glass-border);
  border-radius: 0.75rem;
  overflow: hidden;
  height: 100%;
}

.code-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.625rem 1rem;
  background: rgba(0, 0, 0, 0.3);
  border-bottom: 1px solid var(--glass-border);
}

.file-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.filename {
  font-size: 0.75rem;
  color: var(--text-secondary);
  font-family: 'JetBrains Mono', monospace;
}

.language {
  font-size: 0.625rem;
  color: var(--accent);
  text-transform: uppercase;
  padding: 0.125rem 0.5rem;
  background: rgba(59, 130, 246, 0.2);
  border-radius: 4px;
}

.copy-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  background: transparent;
  border: none;
  color: var(--text-secondary);
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
}

.copy-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: var(--text-primary);
}

.code-content {
  flex: 1;
  overflow: auto;
  padding: 1rem;
}

.code-content :deep(pre) {
  margin: 0;
  background: transparent !important;
}

.code-content :deep(code) {
  font-family: 'JetBrains Mono', 'Fira Code', monospace;
  font-size: 0.8rem;
  line-height: 1.6;
}
</style>
