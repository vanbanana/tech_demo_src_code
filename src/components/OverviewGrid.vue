<script setup lang="ts">
import type { SlideConfig } from '@/types/slides'

defineProps<{
  show: boolean
  slides: SlideConfig[]
  currentIndex: number
}>()

const emit = defineEmits<{
  close: []
  select: [index: number]
}>()

function getSlideTitle(slide: SlideConfig): string {
  if ('title' in slide && typeof slide.title === 'string') {
    return slide.title
  }
  return `Slide`
}

function getSlideTypeLabel(type: SlideConfig['type']): string {
  const labels: Record<SlideConfig['type'], string> = {
    'title': '标题',
    'content': '内容',
    'code-demo': '代码演示',
    'flowchart': '流程图',
    'animation-demo': '动画演示',
    'tech-stack': '技术栈',
    'ai-workflow': 'AI工作流',
  }
  return labels[type] || type
}
</script>

<template>
  <Transition name="fade">
    <div v-if="show" class="overview-overlay" @click="emit('close')">
      <div class="overview-content" @click.stop>
        <div class="overview-header">
          <h2>幻灯片概览</h2>
          <button class="close-btn" @click="emit('close')">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        
        <div class="slides-grid">
          <button
            v-for="(slide, index) in slides"
            :key="index"
            class="slide-thumbnail"
            :class="{ active: index === currentIndex }"
            @click="emit('select', index)"
          >
            <div class="thumbnail-content">
              <span class="slide-number">{{ index + 1 }}</span>
              <span class="slide-type">{{ getSlideTypeLabel(slide.type) }}</span>
              <span class="slide-title">{{ getSlideTitle(slide) }}</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.overview-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(8px);
}

.overview-content {
  max-width: 900px;
  width: 95%;
  max-height: 90vh;
  overflow-y: auto;
  padding: 1.5rem;
  background: var(--glass-bg);
  backdrop-filter: blur(12px);
  border: 1px solid var(--glass-border);
  border-radius: 1rem;
}

.overview-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
}

.overview-header h2 {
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

.slides-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
}

.slide-thumbnail {
  aspect-ratio: 16 / 9;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.03);
  border: 2px solid transparent;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;
}

.slide-thumbnail:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.2);
}

.slide-thumbnail.active {
  border-color: var(--accent);
  background: rgba(59, 130, 246, 0.1);
}

.thumbnail-content {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.slide-number {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--accent);
  margin-bottom: 0.25rem;
}

.slide-type {
  font-size: 0.625rem;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 0.5rem;
}

.slide-title {
  font-size: 0.875rem;
  color: var(--text-primary);
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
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
