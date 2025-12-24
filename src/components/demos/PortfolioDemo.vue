<script setup lang="ts">
import { ref } from 'vue'
import CodePanel from '@/components/CodePanel.vue'

const projects = [
  { id: 1, title: '游戏项目 A', color: '#3b82f6' },
  { id: 2, title: '游戏项目 B', color: '#8b5cf6' },
  { id: 3, title: '游戏项目 C', color: '#ec4899' },
  { id: 4, title: '游戏项目 D', color: '#f59e0b' },
]

const activeIndex = ref(0)
const isHovering = ref(false)
const cardRotation = ref({ x: 0, y: 0 })

function getStackStyle(index: number) {
  const offset = index - activeIndex.value
  const stackOffset = 20
  
  let translateX = 0
  let translateY = 0
  let translateZ = 0
  let scale = 1
  let opacity = 1
  
  if (isHovering.value) {
    translateX = offset * 180
    translateY = Math.abs(offset) * 10
    translateZ = -Math.abs(offset) * 30
    scale = offset === 0 ? 1.05 : 1 - Math.abs(offset) * 0.05
    opacity = 1 - Math.abs(offset) * 0.15
  } else {
    translateX = index * stackOffset
    translateY = index * -stackOffset * 0.8
    translateZ = -index * 15
    scale = 1 - index * 0.02
    opacity = 1 - index * 0.1
  }
  
  return {
    transform: `
      perspective(1200px)
      translateX(${translateX}px)
      translateY(${translateY}px)
      translateZ(${translateZ}px)
      scale(${scale})
    `,
    opacity,
    zIndex: projects.length - Math.abs(offset),
  }
}

function handleCardMouseMove(e: MouseEvent) {
  const card = e.currentTarget as HTMLElement
  const rect = card.getBoundingClientRect()
  const centerX = rect.left + rect.width / 2
  const centerY = rect.top + rect.height / 2
  
  cardRotation.value = {
    x: ((e.clientY - centerY) / (rect.height / 2)) * -10,
    y: ((e.clientX - centerX) / (rect.width / 2)) * 10,
  }
}

function handleCardMouseLeave() {
  cardRotation.value = { x: 0, y: 0 }
}

function handleContainerMove(e: MouseEvent) {
  if (!isHovering.value) return
  const container = e.currentTarget as HTMLElement
  const rect = container.getBoundingClientRect()
  const x = e.clientX - rect.left
  const progress = x / rect.width
  activeIndex.value = Math.round(progress * (projects.length - 1))
}

const codeExample = `// 3D 卡片堆叠效果
function getStackStyle(index: number) {
  const offset = index - activeIndex.value
  
  let translateX = 0, translateY = 0, translateZ = 0
  let scale = 1, opacity = 1
  
  if (isHovering.value) {
    // 展开状态 - 水平展开
    translateX = offset * 180
    translateY = Math.abs(offset) * 10
    translateZ = -Math.abs(offset) * 30
    scale = offset === 0 ? 1.05 : 1 - Math.abs(offset) * 0.05
  } else {
    // 堆叠状态
    translateX = index * 20
    translateY = index * -16
    translateZ = -index * 15
    scale = 1 - index * 0.02
  }
  
  return {
    transform: \`
      perspective(1200px)
      translateX(\${translateX}px)
      translateY(\${translateY}px)
      translateZ(\${translateZ}px)
      scale(\${scale})
    \`,
    opacity,
    zIndex: total - Math.abs(offset),
  }
}

// 3D 视差效果
function handleCardMouseMove(e: MouseEvent) {
  const rect = card.getBoundingClientRect()
  const centerX = rect.left + rect.width / 2
  const centerY = rect.top + rect.height / 2
  
  rotation.value = {
    x: ((e.clientY - centerY) / (rect.height / 2)) * -10,
    y: ((e.clientX - centerX) / (rect.width / 2)) * 10,
  }
}`
</script>

<template>
  <div class="portfolio-demo">
    <div class="preview-section">
      <div class="preview-header">
        <h3>3D 卡片堆叠效果</h3>
        <p>悬停展开卡片，移动鼠标切换焦点</p>
      </div>

      <div 
        class="preview-area"
        @mouseenter="isHovering = true"
        @mouseleave="isHovering = false; activeIndex = 0"
        @mousemove="handleContainerMove"
      >
        <div class="cards-container">
          <div
            v-for="(project, index) in projects"
            :key="project.id"
            class="project-card"
            :style="{
              ...getStackStyle(index),
              '--card-color': project.color,
              transform: getStackStyle(index).transform + 
                (index === activeIndex && isHovering 
                  ? ` rotateX(${cardRotation.x}deg) rotateY(${cardRotation.y}deg)` 
                  : '')
            }"
            @mousemove="index === activeIndex ? handleCardMouseMove($event) : null"
            @mouseleave="handleCardMouseLeave"
          >
            <div class="card-shine"></div>
            <div class="card-content">
              <div class="card-number">{{ String(index + 1).padStart(2, '0') }}</div>
              <h4>{{ project.title }}</h4>
              <p>项目描述内容</p>
              <button class="card-btn">查看详情</button>
            </div>
          </div>
        </div>
      </div>

      <div class="indicators">
        <button
          v-for="(_, index) in projects"
          :key="index"
          class="indicator"
          :class="{ active: index === activeIndex }"
          @click="activeIndex = index; isHovering = true"
        />
      </div>
    </div>

    <div class="code-section">
      <CodePanel 
        :code="codeExample"
        filename="PortfolioStack.vue"
        language="typescript"
      />
    </div>
  </div>
</template>

<style scoped>
.portfolio-demo {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
  height: 100%;
  padding: 0.75rem;
}

.preview-section { display: flex; flex-direction: column; gap: 0.5rem; }

.preview-header { text-align: center; }
.preview-header h3 { font-size: 0.9rem; color: var(--text-primary); margin-bottom: 0.2rem; }
.preview-header p { color: var(--text-secondary); font-size: 0.65rem; }

.preview-area {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 0.5rem;
  padding: 1rem;
  cursor: pointer;
}

.cards-container { position: relative; width: 180px; height: 230px; }

.project-card {
  position: absolute;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, var(--card-color), color-mix(in srgb, var(--card-color) 70%, black));
  border-radius: 0.5rem;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  transform-style: preserve-3d;
}

.card-shine { position: absolute; inset: 0; background: linear-gradient(135deg, rgba(255,255,255,0.2) 0%, transparent 50%); pointer-events: none; }

.card-content { padding: 0.75rem; height: 100%; display: flex; flex-direction: column; }
.card-number { font-size: 0.55rem; color: rgba(255, 255, 255, 0.6); font-family: monospace; margin-bottom: auto; }
.card-content h4 { font-size: 0.85rem; color: white; margin-bottom: 0.25rem; }
.card-content p { font-size: 0.65rem; color: rgba(255, 255, 255, 0.7); margin-bottom: 0.5rem; }
.card-btn {
  padding: 0.35rem 0.75rem;
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 0.3rem;
  color: white;
  font-size: 0.65rem;
  cursor: pointer;
  width: fit-content;
}
.card-btn:hover { background: rgba(255, 255, 255, 0.3); }

.indicators { display: flex; justify-content: center; gap: 0.35rem; }
.indicator { width: 6px; height: 6px; border-radius: 50%; background: rgba(255, 255, 255, 0.2); border: none; cursor: pointer; }
.indicator:hover { background: rgba(255, 255, 255, 0.4); }
.indicator.active { background: var(--accent); transform: scale(1.3); }

.code-section { height: 100%; overflow: hidden; }
</style>
