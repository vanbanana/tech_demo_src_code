import { onMounted, onUnmounted } from 'vue'
import type { UsePresentationReturn } from './usePresentation'

export interface KeyboardOptions {
  enableWheel?: boolean
  wheelThreshold?: number
}

export function useKeyboard(
  presentation: UsePresentationReturn,
  options: KeyboardOptions = {}
) {
  const { enableWheel = true, wheelThreshold = 50 } = options
  
  let lastWheelTime = 0
  const wheelCooldown = 300 // ms

  function handleKeyDown(event: KeyboardEvent) {
    // 忽略输入框中的按键
    if (
      event.target instanceof HTMLInputElement ||
      event.target instanceof HTMLTextAreaElement
    ) {
      return
    }

    switch (event.key) {
      // 导航
      case 'ArrowRight':
      case 'ArrowDown':
        event.preventDefault()
        presentation.next()
        break
        
      case 'ArrowLeft':
      case 'ArrowUp':
        event.preventDefault()
        presentation.prev()
        break
        
      case ' ': // Space
        event.preventDefault()
        presentation.next()
        break
        
      // 数字键跳转 (1-9)
      case '1':
      case '2':
      case '3':
      case '4':
      case '5':
      case '6':
      case '7':
      case '8':
      case '9':
        event.preventDefault()
        presentation.goTo(parseInt(event.key) - 1)
        break
        
      // 模式切换
      case 'f':
      case 'F':
        event.preventDefault()
        presentation.toggleFullscreen()
        break
        
      case 'o':
      case 'O':
        event.preventDefault()
        presentation.toggleOverview()
        break
        
      case '?':
        event.preventDefault()
        presentation.toggleHelp()
        break
        
      case 'Escape':
        event.preventDefault()
        presentation.exitModes()
        break
        
      // Home/End 跳转
      case 'Home':
        event.preventDefault()
        presentation.goTo(0)
        break
        
      case 'End':
        event.preventDefault()
        presentation.goTo(presentation.totalSlides.value - 1)
        break
    }
  }

  function handleWheel(event: WheelEvent) {
    if (!enableWheel) return
    
    // 防抖
    const now = Date.now()
    if (now - lastWheelTime < wheelCooldown) return
    
    // 检查滚动量是否足够
    if (Math.abs(event.deltaY) < wheelThreshold) return
    
    lastWheelTime = now
    
    if (event.deltaY > 0) {
      presentation.next()
    } else {
      presentation.prev()
    }
  }

  onMounted(() => {
    window.addEventListener('keydown', handleKeyDown)
    if (enableWheel) {
      window.addEventListener('wheel', handleWheel, { passive: true })
    }
  })

  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeyDown)
    if (enableWheel) {
      window.removeEventListener('wheel', handleWheel)
    }
  })

  return {
    handleKeyDown,
    handleWheel,
  }
}
