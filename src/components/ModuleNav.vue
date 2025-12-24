<script setup lang="ts">
import { ref } from 'vue'
import type { ModuleConfig, DemoModule } from '@/types/demo'
import gsap from 'gsap'

const props = defineProps<{
  modules: ModuleConfig[]
  active: DemoModule
}>()

const emit = defineEmits<{
  select: [id: DemoModule]
}>()

const navRef = ref<HTMLElement | null>(null)
const itemRefs = ref<HTMLElement[]>([])

function handleSelect(id: DemoModule, index: number) {
  // 点击动画
  if (itemRefs.value[index]) {
    gsap.fromTo(itemRefs.value[index], 
      { scale: 0.95 },
      { scale: 1, duration: 0.3, ease: 'back.out(1.7)' }
    )
  }
  emit('select', id)
}

function setItemRef(el: any, index: number) {
  if (el) itemRefs.value[index] = el
}
</script>

<template>
  <nav ref="navRef" class="module-nav">
    <div class="nav-header">
      <div class="logo">
        <span class="logo-icon">🚀</span>
        <span class="logo-text">Tech Demo</span>
      </div>
    </div>

    <div class="nav-list">
      <button
        v-for="(module, index) in modules"
        :key="module.id"
        :ref="(el) => setItemRef(el, index)"
        class="nav-item"
        :class="{ active: active === module.id }"
        :style="{ '--accent-color': module.color }"
        @click="handleSelect(module.id, index)"
      >
        <span class="item-icon">{{ module.icon }}</span>
        <span class="item-text">{{ module.title }}</span>
        <span class="item-indicator"></span>
      </button>
    </div>

    <div class="nav-footer">
      <p>按 <kbd>1-9</kbd> 快速切换</p>
    </div>
  </nav>
</template>

<style scoped>
.module-nav {
  width: 180px;
  min-width: 180px;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: rgba(0, 0, 0, 0.3);
  border-right: 1px solid var(--glass-border);
}

.nav-header {
  padding: 1rem;
  border-bottom: 1px solid var(--glass-border);
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.logo-icon {
  font-size: 1.25rem;
}

.logo-text {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--text-primary);
}

.nav-list {
  flex: 1;
  padding: 0.5rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.625rem;
  background: transparent;
  border: none;
  border-radius: 0.375rem;
  color: var(--text-secondary);
  font-size: 0.75rem;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  text-align: left;
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-primary);
}

.nav-item.active {
  background: rgba(255, 255, 255, 0.08);
  color: var(--text-primary);
}

.nav-item.active .item-indicator {
  opacity: 1;
  transform: scaleY(1);
}

.item-icon {
  font-size: 1rem;
}

.item-text {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.item-indicator {
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%) scaleY(0);
  width: 3px;
  height: 60%;
  background: var(--accent-color, var(--accent));
  border-radius: 0 2px 2px 0;
  opacity: 0;
  transition: all 0.2s ease;
}

.nav-footer {
  padding: 0.75rem;
  border-top: 1px solid var(--glass-border);
}

.nav-footer p {
  font-size: 0.65rem;
  color: var(--text-secondary);
  margin: 0;
}

.nav-footer kbd {
  padding: 0.125rem 0.25rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 0.25rem;
  font-family: monospace;
  font-size: 0.6rem;
}
</style>
