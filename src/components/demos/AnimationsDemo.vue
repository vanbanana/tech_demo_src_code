<script setup lang="ts">
import { ref, onMounted } from 'vue'
import gsap from 'gsap'
import CodePanel from '@/components/CodePanel.vue'

// 动画类型
type AnimationType = 'stagger' | 'hover' | 'entrance' | 'typewriter'

const activeAnimation = ref<AnimationType>('stagger')
const demoRefs = ref<HTMLElement[]>([])
const typewriterText = ref('')
const isPlaying = ref(false)

// 代码示例
const codeExamples: Record<AnimationType, { code: string; filename: string }> = {
  stagger: {
    filename: 'staggerAnimation.ts',
    code: `// 列表项交错入场动画
function animateItemsIn() {
  gsap.fromTo(itemRefs.value,
    // 起始状态
    { opacity: 0, y: 20, scale: 0.95 },
    // 结束状态
    { 
      opacity: 1, 
      y: 0, 
      scale: 1, 
      duration: 0.4, 
      stagger: 0.05,  // 每个元素延迟 0.05 秒
      ease: 'power3.out' 
    }
  )
}

// 退场动画
function animateItemsOut() {
  return gsap.to(itemRefs.value, {
    opacity: 0, 
    y: -10, 
    scale: 0.95,
    duration: 0.2, 
    stagger: 0.02, 
    ease: 'power2.in'
  })
}`
  },
  hover: {
    filename: 'hoverAnimation.ts',
    code: `// 卡片悬停上浮效果
function onCardHover(el: HTMLElement) {
  gsap.to(el, { 
    y: -8, 
    scale: 1.02,
    boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
    duration: 0.3, 
    ease: 'power2.out' 
  })
}

function onCardLeave(el: HTMLElement) {
  gsap.to(el, { 
    y: 0, 
    scale: 1,
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    duration: 0.3, 
    ease: 'power2.out' 
  })
}`
  },
  entrance: {
    filename: 'entranceAnimation.ts',
    code: `// 页面入场动画
function playEntryAnimation() {
  const tl = gsap.timeline()
  
  // 标题从下方淡入
  tl.from('.hero-title', { 
    opacity: 0, 
    y: 40, 
    duration: 0.8, 
    ease: 'power3.out' 
  })
  
  // 副标题延迟淡入
  tl.from('.hero-subtitle', { 
    opacity: 0, 
    y: 30, 
    duration: 0.6, 
    ease: 'power3.out' 
  }, '-=0.4')  // 提前 0.4 秒开始
  
  // 按钮弹性入场
  tl.from('.hero-btn', {
    opacity: 0,
    scale: 0.8,
    duration: 0.5,
    ease: 'back.out(1.7)'
  }, '-=0.3')
}`
  },
  typewriter: {
    filename: 'typewriterEffect.ts',
    code: `// 打字机效果
const fullText = "我是一个独立游戏开发者"
const displayText = ref('')
let index = 0

function typeWriter() {
  if (index < fullText.length) {
    displayText.value += fullText.charAt(index)
    index++
    setTimeout(typeWriter, 50)  // 每 50ms 打一个字
  }
}

// 使用 GSAP 实现更流畅的打字效果
function gsapTypewriter(text: string, target: HTMLElement) {
  const chars = text.split('')
  target.innerHTML = ''
  
  chars.forEach((char, i) => {
    const span = document.createElement('span')
    span.textContent = char
    span.style.opacity = '0'
    target.appendChild(span)
    
    gsap.to(span, {
      opacity: 1,
      duration: 0.05,
      delay: i * 0.05,
      ease: 'none'
    })
  })
}`
  }
}

// 播放交错动画
function playStaggerAnimation() {
  if (isPlaying.value) return
  isPlaying.value = true
  
  // 重置
  gsap.set(demoRefs.value, { opacity: 0, y: 20, scale: 0.95 })
  
  // 播放
  gsap.to(demoRefs.value, {
    opacity: 1,
    y: 0,
    scale: 1,
    duration: 0.4,
    stagger: 0.08,
    ease: 'power3.out',
    onComplete: () => { isPlaying.value = false }
  })
}

// 播放入场动画
function playEntranceAnimation() {
  if (isPlaying.value) return
  isPlaying.value = true
  
  const tl = gsap.timeline({
    onComplete: () => { isPlaying.value = false }
  })
  
  gsap.set('.demo-title', { opacity: 0, y: 40 })
  gsap.set('.demo-subtitle', { opacity: 0, y: 30 })
  gsap.set('.demo-btn', { opacity: 0, scale: 0.8 })
  
  tl.to('.demo-title', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
    .to('.demo-subtitle', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
    .to('.demo-btn', { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)' }, '-=0.3')
}

// 播放打字机效果
function playTypewriterAnimation() {
  if (isPlaying.value) return
  isPlaying.value = true
  
  const text = '我是一个独立游戏开发者，有合作意愿请联系！'
  typewriterText.value = ''
  let i = 0
  
  function type() {
    if (i < text.length) {
      typewriterText.value += text.charAt(i)
      i++
      setTimeout(type, 60)
    } else {
      isPlaying.value = false
    }
  }
  type()
}

function setDemoRef(el: any, index: number) {
  if (el) demoRefs.value[index] = el
}

function playCurrentAnimation() {
  switch (activeAnimation.value) {
    case 'stagger':
      playStaggerAnimation()
      break
    case 'entrance':
      playEntranceAnimation()
      break
    case 'typewriter':
      playTypewriterAnimation()
      break
  }
}

onMounted(() => {
  playStaggerAnimation()
})
</script>

<template>
  <div class="animations-demo">
    <!-- 左侧：效果预览 -->
    <div class="preview-section">
      <div class="animation-tabs">
        <button 
          v-for="type in (['stagger', 'hover', 'entrance', 'typewriter'] as AnimationType[])"
          :key="type"
          class="tab-btn"
          :class="{ active: activeAnimation === type }"
          @click="activeAnimation = type"
        >
          {{ { stagger: '交错动画', hover: '悬停效果', entrance: '入场动画', typewriter: '打字机' }[type] }}
        </button>
      </div>

      <div class="preview-area">
        <!-- 交错动画演示 -->
        <div v-if="activeAnimation === 'stagger'" class="stagger-demo">
          <div 
            v-for="i in 6" 
            :key="i"
            :ref="(el) => setDemoRef(el, i - 1)"
            class="stagger-item"
          >
            <div class="item-icon">{{ ['📝', '🎨', '🚀', '💡', '⚡', '🎯'][i-1] }}</div>
            <div class="item-text">列表项 {{ i }}</div>
          </div>
        </div>

        <!-- 悬停效果演示 -->
        <div v-else-if="activeAnimation === 'hover'" class="hover-demo">
          <div 
            v-for="i in 3" 
            :key="i"
            class="hover-card"
            @mouseenter="(e) => gsap.to(e.currentTarget, { y: -8, scale: 1.02, duration: 0.3, ease: 'power2.out' })"
            @mouseleave="(e) => gsap.to(e.currentTarget, { y: 0, scale: 1, duration: 0.3, ease: 'power2.out' })"
          >
            <div class="card-icon">{{ ['🎮', '🎬', '🎵'][i-1] }}</div>
            <div class="card-title">卡片 {{ i }}</div>
            <div class="card-desc">悬停查看效果</div>
          </div>
        </div>

        <!-- 入场动画演示 -->
        <div v-else-if="activeAnimation === 'entrance'" class="entrance-demo">
          <h2 class="demo-title">欢迎来到我的博客</h2>
          <p class="demo-subtitle">探索技术与创意的交汇点</p>
          <button class="demo-btn">开始探索</button>
        </div>

        <!-- 打字机效果演示 -->
        <div v-else-if="activeAnimation === 'typewriter'" class="typewriter-demo">
          <div class="typewriter-container">
            <span class="typewriter-text">{{ typewriterText }}</span>
            <span class="cursor">|</span>
          </div>
        </div>
      </div>

      <button 
        class="play-btn" 
        @click="playCurrentAnimation"
        :disabled="isPlaying"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <polygon points="5 3 19 12 5 21 5 3"></polygon>
        </svg>
        {{ isPlaying ? '播放中...' : '播放动画' }}
      </button>
    </div>

    <!-- 右侧：代码展示 -->
    <div class="code-section">
      <CodePanel 
        :code="codeExamples[activeAnimation].code"
        :filename="codeExamples[activeAnimation].filename"
        language="typescript"
      />
    </div>
  </div>
</template>

<style scoped>
.animations-demo {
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

.animation-tabs {
  display: flex;
  gap: 0.375rem;
  flex-wrap: wrap;
}

.tab-btn {
  padding: 0.375rem 0.75rem;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 0.375rem;
  color: var(--text-secondary);
  font-size: 0.75rem;
  cursor: pointer;
  transition: all 0.2s;
}

.tab-btn:hover {
  background: rgba(255, 255, 255, 0.08);
  color: var(--text-primary);
}

.tab-btn.active {
  background: var(--accent);
  border-color: var(--accent);
  color: white;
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
  min-height: 200px;
}

/* 交错动画 */
.stagger-demo {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;
  width: 100%;
  max-width: 350px;
}

.stagger-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--glass-border);
  border-radius: 0.5rem;
}

.item-icon {
  font-size: 1.25rem;
}

.item-text {
  color: var(--text-primary);
  font-size: 0.75rem;
}

/* 悬停效果 */
.hover-demo {
  display: flex;
  gap: 1rem;
}

.hover-card {
  width: 110px;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--glass-border);
  border-radius: 0.75rem;
  text-align: center;
  cursor: pointer;
  transition: box-shadow 0.3s;
}

.card-icon {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.card-title {
  color: var(--text-primary);
  font-weight: 600;
  font-size: 0.8rem;
  margin-bottom: 0.25rem;
}

.card-desc {
  color: var(--text-secondary);
  font-size: 0.65rem;
}

/* 入场动画 */
.entrance-demo {
  text-align: center;
}

.demo-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.demo-subtitle {
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin-bottom: 1rem;
}

.demo-btn {
  padding: 0.625rem 1.5rem;
  background: linear-gradient(135deg, var(--accent), #8b5cf6);
  border: none;
  border-radius: 2rem;
  color: white;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
}

/* 打字机效果 */
.typewriter-demo {
  text-align: center;
}

.typewriter-container {
  font-size: 1.25rem;
  color: var(--text-primary);
}

.cursor {
  animation: blink 1s infinite;
  color: var(--accent);
}

@keyframes blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}

.play-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  padding: 0.5rem 1rem;
  background: var(--accent);
  border: none;
  border-radius: 0.375rem;
  color: white;
  font-size: 0.75rem;
  cursor: pointer;
  transition: all 0.2s;
}

.play-btn:hover:not(:disabled) {
  background: var(--accent-hover);
}

.play-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.code-section {
  height: 100%;
  overflow: hidden;
}
</style>
