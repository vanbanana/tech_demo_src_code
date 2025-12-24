<script setup lang="ts">
import { ref } from 'vue'
import CodePanel from '@/components/CodePanel.vue'

const dockItems = [
  { icon: '🏠', label: '首页' },
  { icon: '📝', label: '博客' },
  { icon: '🎨', label: '作品' },
  { icon: '🔖', label: '书签' },
  { icon: '📚', label: '学习' },
  { icon: '⚙️', label: '设置' },
]

const mouseX = ref<number | null>(null)
const dockRef = ref<HTMLElement | null>(null)

function handleMouseMove(e: MouseEvent) {
  if (!dockRef.value) return
  const rect = dockRef.value.getBoundingClientRect()
  mouseX.value = e.clientX - rect.left
}

function handleMouseLeave() {
  mouseX.value = null
}

function getItemScale(index: number): number {
  if (mouseX.value === null) return 1
  
  const itemWidth = 64
  const itemCenter = index * itemWidth + itemWidth / 2
  const distance = Math.abs(mouseX.value - itemCenter)
  const maxDistance = 150
  
  if (distance > maxDistance) return 1
  
  const scale = 1 + (1 - distance / maxDistance) * 0.5
  return Math.min(scale, 1.5)
}

const codeExample = `// Dock 栏鼠标悬停放大效果
const mouseX = ref<number | null>(null)

function handleMouseMove(e: MouseEvent) {
  const rect = dockRef.value.getBoundingClientRect()
  mouseX.value = e.clientX - rect.left
}

function getItemScale(index: number): number {
  if (mouseX.value === null) return 1
  
  const itemWidth = 64
  const itemCenter = index * itemWidth + itemWidth / 2
  const distance = Math.abs(mouseX.value - itemCenter)
  const maxDistance = 150  // 影响范围
  
  if (distance > maxDistance) return 1
  
  // 距离越近，放大越多
  const scale = 1 + (1 - distance / maxDistance) * 0.5
  return Math.min(scale, 1.5)
}

// 在模板中使用
<div 
  v-for="(item, index) in items"
  :style="{ transform: \`scale(\${getItemScale(index)})\` }"
>
  {{ item.icon }}
</div>`
</script>

<template>
  <div class="dock-demo">
    <div class="preview-section">
      <div class="preview-header">
        <h3>Dock 栏效果演示</h3>
        <p>移动鼠标到图标上查看放大效果</p>
      </div>

      <div class="preview-area">
        <div 
          ref="dockRef"
          class="dock"
          @mousemove="handleMouseMove"
          @mouseleave="handleMouseLeave"
        >
          <div 
            v-for="(item, index) in dockItems"
            :key="index"
            class="dock-item"
            :style="{ transform: `scale(${getItemScale(index)})` }"
          >
            <span class="dock-icon">{{ item.icon }}</span>
            <span class="dock-label">{{ item.label }}</span>
          </div>
        </div>
      </div>

      <div class="explanation">
        <div class="exp-item">
          <span class="exp-icon">📐</span>
          <div>
            <strong>距离计算</strong>
            <p>计算鼠标位置与每个图标中心的距离</p>
          </div>
        </div>
        <div class="exp-item">
          <span class="exp-icon">📈</span>
          <div>
            <strong>缩放映射</strong>
            <p>距离越近，缩放比例越大（最大 1.5 倍）</p>
          </div>
        </div>
        <div class="exp-item">
          <span class="exp-icon">🎯</span>
          <div>
            <strong>影响范围</strong>
            <p>150px 范围内的图标都会受到影响</p>
          </div>
        </div>
      </div>
    </div>

    <div class="code-section">
      <CodePanel 
        :code="codeExample"
        filename="DockBar.vue"
        language="typescript"
      />
    </div>
  </div>
</template>

<style scoped>
.dock-demo {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  height: 100%;
  padding: 1rem;
}

.preview-section {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.preview-header {
  text-align: center;
}

.preview-header h3 {
  font-size: 1rem;
  color: var(--text-primary);
  margin-bottom: 0.25rem;
}

.preview-header p {
  color: var(--text-secondary);
  font-size: 0.75rem;
}

.preview-area {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 0.75rem;
  padding: 1.5rem;
}

.dock {
  display: flex;
  align-items: flex-end;
  gap: 0.375rem;
  padding: 0.5rem 0.75rem;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
}

.dock-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.125rem;
  padding: 0.375rem;
  cursor: pointer;
  transition: transform 0.15s ease-out;
  transform-origin: bottom center;
}

.dock-icon {
  font-size: 2rem;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3));
}

.dock-label {
  font-size: 0.55rem;
  color: var(--text-secondary);
  opacity: 0;
  transition: opacity 0.2s;
}

.dock-item:hover .dock-label {
  opacity: 1;
}

.explanation {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.exp-item {
  display: flex;
  align-items: flex-start;
  gap: 0.625rem;
  padding: 0.625rem;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 0.5rem;
}

.exp-icon {
  font-size: 1.125rem;
}

.exp-item strong {
  color: var(--text-primary);
  font-size: 0.75rem;
  display: block;
  margin-bottom: 0.125rem;
}

.exp-item p {
  color: var(--text-secondary);
  font-size: 0.65rem;
  margin: 0;
}

.code-section {
  height: 100%;
  overflow: hidden;
}
</style>
