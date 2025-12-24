import { ref, computed, readonly } from 'vue'
import type { SlideConfig, PresentationConfig } from '@/types/slides'

// ========== 导航逻辑（纯函数，便于测试） ==========

export function navigate(
  currentIndex: number,
  totalSlides: number,
  forward: boolean
): number {
  if (totalSlides <= 0) return 0
  
  if (forward) {
    return currentIndex >= totalSlides - 1 ? currentIndex : currentIndex + 1
  } else {
    return currentIndex <= 0 ? 0 : currentIndex - 1
  }
}

export function goToSlide(
  targetIndex: number,
  totalSlides: number
): number {
  if (totalSlides <= 0) return 0
  return Math.max(0, Math.min(targetIndex, totalSlides - 1))
}

export function calculateProgress(
  currentIndex: number,
  totalSlides: number
): number {
  if (totalSlides <= 0) return 0
  return (currentIndex + 1) / totalSlides
}

// ========== Composable ==========

export function usePresentation(config?: PresentationConfig) {
  // 状态
  const slides = ref<SlideConfig[]>(config?.slides || [])
  const currentSlideIndex = ref(0)
  const currentStepIndex = ref(0)
  const isFullscreen = ref(false)
  const isOverviewMode = ref(false)
  const showHelp = ref(false)
  const isTransitioning = ref(false)
  const transitionDirection = ref<'forward' | 'backward'>('forward')

  // 计算属性
  const totalSlides = computed(() => slides.value.length)
  const currentSlide = computed(() => slides.value[currentSlideIndex.value] || null)
  const progress = computed(() => calculateProgress(currentSlideIndex.value, totalSlides.value))
  const hasNext = computed(() => currentSlideIndex.value < totalSlides.value - 1)
  const hasPrev = computed(() => currentSlideIndex.value > 0)

  // 获取当前幻灯片的步骤数
  const currentSlideSteps = computed(() => {
    const slide = currentSlide.value
    if (!slide) return 0
    
    if (slide.type === 'content' && slide.steps) {
      return slide.steps.length
    }
    if (slide.type === 'flowchart' && slide.animationSteps) {
      return slide.animationSteps.length
    }
    return 0
  })

  // 导航方法
  function next() {
    // 如果当前幻灯片有步骤且未完成，先进入下一步
    if (currentStepIndex.value < currentSlideSteps.value) {
      currentStepIndex.value++
      return
    }
    
    // 否则进入下一张幻灯片
    const newIndex = navigate(currentSlideIndex.value, totalSlides.value, true)
    if (newIndex !== currentSlideIndex.value) {
      transitionDirection.value = 'forward'
      isTransitioning.value = true
      currentSlideIndex.value = newIndex
      currentStepIndex.value = 0
      setTimeout(() => { isTransitioning.value = false }, 300)
    }
  }

  function prev() {
    // 如果当前有步骤，先回退步骤
    if (currentStepIndex.value > 0) {
      currentStepIndex.value--
      return
    }
    
    // 否则回到上一张幻灯片
    const newIndex = navigate(currentSlideIndex.value, totalSlides.value, false)
    if (newIndex !== currentSlideIndex.value) {
      transitionDirection.value = 'backward'
      isTransitioning.value = true
      currentSlideIndex.value = newIndex
      currentStepIndex.value = 0
      setTimeout(() => { isTransitioning.value = false }, 300)
    }
  }

  function goTo(index: number) {
    const newIndex = goToSlide(index, totalSlides.value)
    if (newIndex !== currentSlideIndex.value) {
      transitionDirection.value = newIndex > currentSlideIndex.value ? 'forward' : 'backward'
      isTransitioning.value = true
      currentSlideIndex.value = newIndex
      currentStepIndex.value = 0
      setTimeout(() => { isTransitioning.value = false }, 300)
    }
  }

  // 模式切换
  function toggleFullscreen() {
    isFullscreen.value = !isFullscreen.value
    
    if (isFullscreen.value) {
      document.documentElement.requestFullscreen?.()
    } else {
      document.exitFullscreen?.()
    }
  }

  function toggleOverview() {
    isOverviewMode.value = !isOverviewMode.value
  }

  function toggleHelp() {
    showHelp.value = !showHelp.value
  }

  function exitModes() {
    isFullscreen.value = false
    isOverviewMode.value = false
    showHelp.value = false
    document.exitFullscreen?.()
  }

  // 加载配置
  function loadConfig(config: PresentationConfig) {
    slides.value = config.slides
    currentSlideIndex.value = 0
    currentStepIndex.value = 0
  }

  return {
    // 状态（只读）
    slides: readonly(slides),
    currentSlideIndex: readonly(currentSlideIndex),
    currentStepIndex: readonly(currentStepIndex),
    isFullscreen: readonly(isFullscreen),
    isOverviewMode: readonly(isOverviewMode),
    showHelp: readonly(showHelp),
    isTransitioning: readonly(isTransitioning),
    transitionDirection: readonly(transitionDirection),
    
    // 计算属性
    totalSlides,
    currentSlide,
    progress,
    hasNext,
    hasPrev,
    currentSlideSteps,
    
    // 方法
    next,
    prev,
    goTo,
    toggleFullscreen,
    toggleOverview,
    toggleHelp,
    exitModes,
    loadConfig,
  }
}

export type UsePresentationReturn = ReturnType<typeof usePresentation>
