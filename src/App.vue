<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { modules } from '@/config/modules'
import type { DemoModule } from '@/types/demo'

// 演示模块组件
import ModuleNav from '@/components/ModuleNav.vue'
import AnimationsDemo from '@/components/demos/AnimationsDemo.vue'
import DockDemo from '@/components/demos/DockDemo.vue'
import PortfolioDemo from '@/components/demos/PortfolioDemo.vue'
import AIAssistantDemo from '@/components/demos/AIAssistantDemo.vue'
import AIWritingDemo from '@/components/demos/AIWritingDemo.vue'
import AIRecommendDemo from '@/components/demos/AIRecommendDemo.vue'
import AILearningDemo from '@/components/demos/AILearningDemo.vue'
import DataFlowDemo from '@/components/demos/DataFlowDemo.vue'
import BackendCrudDemo from '@/components/demos/BackendCrudDemo.vue'

const activeModule = ref<DemoModule>('animations')

const currentModule = computed(() => 
  modules.find(m => m.id === activeModule.value)
)

const demoComponents: Record<DemoModule, any> = {
  'animations': AnimationsDemo,
  'dock': DockDemo,
  'portfolio': PortfolioDemo,
  'ai-assistant': AIAssistantDemo,
  'ai-writing': AIWritingDemo,
  'ai-recommend': AIRecommendDemo,
  'ai-learning': AILearningDemo,
  'data-flow': DataFlowDemo,
  'backend-crud': BackendCrudDemo,
}

function setModule(id: DemoModule) {
  activeModule.value = id
}

// 键盘快捷键
function handleKeydown(e: KeyboardEvent) {
  // 如果焦点在输入框内，不处理
  if ((e.target as HTMLElement).tagName === 'INPUT' || 
      (e.target as HTMLElement).tagName === 'TEXTAREA') {
    return
  }
  
  const num = parseInt(e.key)
  if (num >= 1 && num <= 9 && modules[num - 1]) {
    activeModule.value = modules[num - 1].id
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div class="app">
    <!-- 侧边导航 -->
    <ModuleNav 
      :modules="modules" 
      :active="activeModule" 
      @select="setModule" 
    />

    <!-- 主内容区 -->
    <main class="main-content">
      <header class="demo-header">
        <div class="header-info">
          <span class="module-icon">{{ currentModule?.icon }}</span>
          <div>
            <h1>{{ currentModule?.title }}</h1>
            <p>{{ currentModule?.subtitle }}</p>
          </div>
        </div>
        <div class="header-badge">
          个人博客系统 · 技术演示
        </div>
      </header>

      <div class="demo-container">
        <Transition name="fade" mode="out-in">
          <component 
            :is="demoComponents[activeModule]" 
            :key="activeModule"
          />
        </Transition>
      </div>
    </main>
  </div>
</template>

<style scoped>
.app {
  display: flex;
  width: 100vw;
  height: 100vh;
  background: var(--bg-primary);
  overflow: hidden;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.demo-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1.5rem;
  border-bottom: 1px solid var(--glass-border);
  background: rgba(0, 0, 0, 0.2);
}

.header-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.module-icon {
  font-size: 1.5rem;
}

.header-info h1 {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.header-info p {
  font-size: 0.75rem;
  color: var(--text-secondary);
  margin: 0;
}

.header-badge {
  padding: 0.375rem 0.75rem;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 2rem;
  font-size: 0.65rem;
  color: var(--text-secondary);
}

.demo-container {
  flex: 1;
  overflow: hidden;
  position: relative;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
