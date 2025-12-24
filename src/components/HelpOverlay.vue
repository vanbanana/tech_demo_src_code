<script setup lang="ts">
defineProps<{
  show: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const shortcuts = [
  { key: '← / ↑', description: '上一页' },
  { key: '→ / ↓ / Space', description: '下一页' },
  { key: '1-9', description: '跳转到指定页' },
  { key: 'Home', description: '跳转到第一页' },
  { key: 'End', description: '跳转到最后一页' },
  { key: 'F', description: '切换全屏' },
  { key: 'O', description: '切换概览模式' },
  { key: '?', description: '显示/隐藏帮助' },
  { key: 'Esc', description: '退出全屏/概览/帮助' },
]
</script>

<template>
  <Transition name="fade">
    <div v-if="show" class="help-overlay" @click="emit('close')">
      <div class="help-content glass-card" @click.stop>
        <div class="help-header">
          <h2>键盘快捷键</h2>
          <button class="close-btn" @click="emit('close')">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        
        <div class="shortcuts-list">
          <div 
            v-for="shortcut in shortcuts" 
            :key="shortcut.key"
            class="shortcut-item"
          >
            <kbd class="shortcut-key">{{ shortcut.key }}</kbd>
            <span class="shortcut-desc">{{ shortcut.description }}</span>
          </div>
        </div>
        
        <div class="help-footer">
          <p>按 <kbd>?</kbd> 或 <kbd>Esc</kbd> 关闭此帮助</p>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.help-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
}

.help-content {
  max-width: 400px;
  width: 90%;
  padding: 1.5rem;
}

.help-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
}

.help-header h2 {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-primary);
}

.close-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  color: var(--text-secondary);
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: var(--text-primary);
}

.shortcuts-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.shortcut-item {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.shortcut-key {
  min-width: 120px;
  padding: 0.25rem 0.5rem;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 4px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  color: var(--accent);
  text-align: center;
}

.shortcut-desc {
  color: var(--text-secondary);
  font-size: 0.875rem;
}

.help-footer {
  margin-top: 1.5rem;
  padding-top: 1rem;
  border-top: 1px solid var(--glass-border);
  text-align: center;
}

.help-footer p {
  color: var(--text-secondary);
  font-size: 0.75rem;
}

.help-footer kbd {
  padding: 0.125rem 0.375rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
}

/* 动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
