<script setup lang="ts">
import { computed, type Component } from 'vue'
import type { SlideConfig } from '@/types/slides'

// 幻灯片组件
import TitleSlide from './slides/TitleSlide.vue'
import ContentSlide from './slides/ContentSlide.vue'
import CodeDemoSlide from './slides/CodeDemoSlide.vue'
import FlowChartSlide from './slides/FlowChartSlide.vue'
import AnimationDemoSlide from './slides/AnimationDemoSlide.vue'
import TechStackSlide from './slides/TechStackSlide.vue'
import AIWorkflowSlide from './slides/AIWorkflowSlide.vue'

const props = defineProps<{
  slide: SlideConfig | null
  stepIndex: number
  isTransitioning: boolean
  direction: 'forward' | 'backward'
}>()

const componentMap: Record<string, Component> = {
  'title': TitleSlide,
  'content': ContentSlide,
  'code-demo': CodeDemoSlide,
  'flowchart': FlowChartSlide,
  'animation-demo': AnimationDemoSlide,
  'tech-stack': TechStackSlide,
  'ai-workflow': AIWorkflowSlide,
}

const slideComponent = computed(() => {
  if (!props.slide) return null
  return componentMap[props.slide.type] || null
})
</script>

<template>
  <div class="slide-container">
    <Transition
      :name="direction === 'forward' ? 'slide-forward' : 'slide-backward'"
      mode="out-in"
    >
      <div
        v-if="slide && slideComponent"
        :key="slide.type + '-' + JSON.stringify(slide).slice(0, 50)"
        class="slide-wrapper"
      >
        <component
          :is="slideComponent"
          :config="slide as any"
          :step-index="stepIndex"
        />
      </div>
      <div v-else class="slide-wrapper empty-slide">
        <div class="text-center">
          <p class="text-2xl text-gray-400">No slide to display</p>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.slide-container {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
}

.slide-wrapper {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem 1rem;
  box-sizing: border-box;
}

.empty-slide {
  background: var(--bg-secondary);
}

/* 前进动画 */
.slide-forward-enter-active,
.slide-forward-leave-active {
  transition: all 0.3s ease-out;
}

.slide-forward-enter-from {
  opacity: 0;
  transform: translateX(30px);
}

.slide-forward-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}

/* 后退动画 */
.slide-backward-enter-active,
.slide-backward-leave-active {
  transition: all 0.3s ease-out;
}

.slide-backward-enter-from {
  opacity: 0;
  transform: translateX(-30px);
}

.slide-backward-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
</style>
