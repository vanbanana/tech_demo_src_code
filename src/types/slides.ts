// ========== 基础幻灯片类型 ==========

export interface TitleSlideConfig {
  type: 'title'
  title: string
  subtitle?: string
  background?: 'gradient' | 'particles' | 'plain'
}

export interface ContentSlideConfig {
  type: 'content'
  title: string
  content: string  // Markdown 格式
  layout?: 'center' | 'left' | 'two-column'
  steps?: readonly string[]  // 分步显示的内容
}

export interface CodeDemoSlideConfig {
  type: 'code-demo'
  title: string
  description?: string
  code: string
  language: 'typescript' | 'vue' | 'css' | 'html' | 'json' | 'javascript' | 'prisma' | 'bash'
  filename?: string
  highlightLines?: number[]
  preview?: {
    type: 'component' | 'html' | 'iframe'
    content: string
  }
  runnable?: boolean
}

export interface FlowChartSlideConfig {
  type: 'flowchart'
  title: string
  description?: string
  diagram: string  // Mermaid 语法
  animationSteps?: {
    highlight: string[]  // 高亮的节点ID
    description: string
  }[]
}

export interface AnimationDemoSlideConfig {
  type: 'animation-demo'
  title: string
  description?: string
  code: string
  previewHtml: string
  controls?: {
    name: string
    type: 'slider' | 'toggle' | 'select'
    min?: number
    max?: number
    step?: number
    options?: string[]
    default?: number | boolean | string
  }[]
}

export interface TechStackItem {
  name: string
  icon?: string
  version?: string
  description?: string
}

export interface TechStackCategory {
  name: string
  items: TechStackItem[]
}

export interface TechStackSlideConfig {
  type: 'tech-stack'
  title: string
  description?: string
  categories: TechStackCategory[]
}

export interface AIWorkflowState {
  id: string
  name: string
  description?: string
}

export interface AIWorkflowTransition {
  from: string
  to: string
  trigger: string
}

export interface AIWorkflowMessage {
  role: 'user' | 'assistant'
  content: string
  streaming?: boolean
}

export interface AIWorkflowSlideConfig {
  type: 'ai-workflow'
  title: string
  description?: string
  states: AIWorkflowState[]
  transitions: AIWorkflowTransition[]
  demoMessages?: AIWorkflowMessage[]
}

// ========== 联合类型 ==========

export type SlideConfig =
  | TitleSlideConfig
  | ContentSlideConfig
  | CodeDemoSlideConfig
  | FlowChartSlideConfig
  | AnimationDemoSlideConfig
  | TechStackSlideConfig
  | AIWorkflowSlideConfig

// ========== 演示配置 ==========

export interface PresentationConfig {
  title: string
  author: string
  date: string
  theme: 'dark' | 'light'
  slides: SlideConfig[]
}

// ========== 演示状态 ==========

export interface PresentationState {
  currentSlideIndex: number
  currentStepIndex: number
  isFullscreen: boolean
  isOverviewMode: boolean
  showHelp: boolean
  slides: SlideConfig[]
  totalSlides: number
  isTransitioning: boolean
  transitionDirection: 'forward' | 'backward'
}

// ========== 代码演示状态 ==========

export interface CodeDemoState {
  code: string
  highlightedLines: number[]
  isRunning: boolean
  output: string | null
  error: string | null
}

// ========== 动画演示状态 ==========

export interface AnimationDemoState {
  isPlaying: boolean
  progress: number
  parameters: Record<string, number | boolean | string>
}
