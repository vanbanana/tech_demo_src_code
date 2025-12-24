import type {
  SlideConfig,
  PresentationConfig,
  TitleSlideConfig,
  ContentSlideConfig,
  CodeDemoSlideConfig,
  FlowChartSlideConfig,
  AnimationDemoSlideConfig,
  TechStackSlideConfig,
  AIWorkflowSlideConfig,
} from '@/types/slides'

// ========== 验证错误类型 ==========

export interface ValidationError {
  path: string
  message: string
}

export interface ValidationResult {
  valid: boolean
  errors: ValidationError[]
}

// ========== 类型守卫 ==========

const VALID_SLIDE_TYPES = [
  'title',
  'content',
  'code-demo',
  'flowchart',
  'animation-demo',
  'tech-stack',
  'ai-workflow',
] as const

const VALID_LANGUAGES = [
  'typescript',
  'vue',
  'css',
  'html',
  'json',
  'javascript',
  'prisma',
  'bash',
] as const

function isValidSlideType(type: unknown): type is SlideConfig['type'] {
  return typeof type === 'string' && VALID_SLIDE_TYPES.includes(type as any)
}

function isValidLanguage(lang: unknown): lang is CodeDemoSlideConfig['language'] {
  return typeof lang === 'string' && VALID_LANGUAGES.includes(lang as any)
}

// ========== 单个幻灯片验证 ==========

function validateTitleSlide(slide: unknown, path: string): ValidationError[] {
  const errors: ValidationError[] = []
  const s = slide as TitleSlideConfig

  if (typeof s.title !== 'string' || s.title.trim() === '') {
    errors.push({ path: `${path}.title`, message: 'Title is required and must be a non-empty string' })
  }

  if (s.subtitle !== undefined && typeof s.subtitle !== 'string') {
    errors.push({ path: `${path}.subtitle`, message: 'Subtitle must be a string' })
  }

  if (s.background !== undefined && !['gradient', 'particles', 'plain'].includes(s.background)) {
    errors.push({ path: `${path}.background`, message: 'Background must be "gradient", "particles", or "plain"' })
  }

  return errors
}

function validateContentSlide(slide: unknown, path: string): ValidationError[] {
  const errors: ValidationError[] = []
  const s = slide as ContentSlideConfig

  if (typeof s.title !== 'string' || s.title.trim() === '') {
    errors.push({ path: `${path}.title`, message: 'Title is required' })
  }

  if (typeof s.content !== 'string') {
    errors.push({ path: `${path}.content`, message: 'Content is required and must be a string' })
  }

  if (s.layout !== undefined && !['center', 'left', 'two-column'].includes(s.layout)) {
    errors.push({ path: `${path}.layout`, message: 'Layout must be "center", "left", or "two-column"' })
  }

  if (s.steps !== undefined && !Array.isArray(s.steps)) {
    errors.push({ path: `${path}.steps`, message: 'Steps must be an array of strings' })
  }

  return errors
}

function validateCodeDemoSlide(slide: unknown, path: string): ValidationError[] {
  const errors: ValidationError[] = []
  const s = slide as CodeDemoSlideConfig

  if (typeof s.title !== 'string' || s.title.trim() === '') {
    errors.push({ path: `${path}.title`, message: 'Title is required' })
  }

  if (typeof s.code !== 'string') {
    errors.push({ path: `${path}.code`, message: 'Code is required and must be a string' })
  }

  if (!isValidLanguage(s.language)) {
    errors.push({ path: `${path}.language`, message: `Language must be one of: ${VALID_LANGUAGES.join(', ')}` })
  }

  return errors
}

function validateFlowChartSlide(slide: unknown, path: string): ValidationError[] {
  const errors: ValidationError[] = []
  const s = slide as FlowChartSlideConfig

  if (typeof s.title !== 'string' || s.title.trim() === '') {
    errors.push({ path: `${path}.title`, message: 'Title is required' })
  }

  if (typeof s.diagram !== 'string' || s.diagram.trim() === '') {
    errors.push({ path: `${path}.diagram`, message: 'Diagram is required and must be a non-empty string' })
  }

  return errors
}

function validateAnimationDemoSlide(slide: unknown, path: string): ValidationError[] {
  const errors: ValidationError[] = []
  const s = slide as AnimationDemoSlideConfig

  if (typeof s.title !== 'string' || s.title.trim() === '') {
    errors.push({ path: `${path}.title`, message: 'Title is required' })
  }

  if (typeof s.code !== 'string') {
    errors.push({ path: `${path}.code`, message: 'Code is required' })
  }

  if (typeof s.previewHtml !== 'string') {
    errors.push({ path: `${path}.previewHtml`, message: 'Preview HTML is required' })
  }

  return errors
}

function validateTechStackSlide(slide: unknown, path: string): ValidationError[] {
  const errors: ValidationError[] = []
  const s = slide as TechStackSlideConfig

  if (typeof s.title !== 'string' || s.title.trim() === '') {
    errors.push({ path: `${path}.title`, message: 'Title is required' })
  }

  if (!Array.isArray(s.categories)) {
    errors.push({ path: `${path}.categories`, message: 'Categories is required and must be an array' })
  } else {
    s.categories.forEach((cat, i) => {
      if (typeof cat.name !== 'string' || cat.name.trim() === '') {
        errors.push({ path: `${path}.categories[${i}].name`, message: 'Category name is required' })
      }
      if (!Array.isArray(cat.items)) {
        errors.push({ path: `${path}.categories[${i}].items`, message: 'Items must be an array' })
      } else {
        cat.items.forEach((item, j) => {
          if (typeof item.name !== 'string' || item.name.trim() === '') {
            errors.push({ path: `${path}.categories[${i}].items[${j}].name`, message: 'Item name is required' })
          }
        })
      }
    })
  }

  return errors
}

function validateAIWorkflowSlide(slide: unknown, path: string): ValidationError[] {
  const errors: ValidationError[] = []
  const s = slide as AIWorkflowSlideConfig

  if (typeof s.title !== 'string' || s.title.trim() === '') {
    errors.push({ path: `${path}.title`, message: 'Title is required' })
  }

  if (!Array.isArray(s.states)) {
    errors.push({ path: `${path}.states`, message: 'States is required and must be an array' })
  } else {
    s.states.forEach((state, i) => {
      if (typeof state.id !== 'string' || state.id.trim() === '') {
        errors.push({ path: `${path}.states[${i}].id`, message: 'State id is required' })
      }
      if (typeof state.name !== 'string' || state.name.trim() === '') {
        errors.push({ path: `${path}.states[${i}].name`, message: 'State name is required' })
      }
    })
  }

  if (!Array.isArray(s.transitions)) {
    errors.push({ path: `${path}.transitions`, message: 'Transitions is required and must be an array' })
  }

  return errors
}

// ========== 主验证函数 ==========

export function validateSlideConfig(slide: unknown, index: number): ValidationError[] {
  const path = `slides[${index}]`

  if (typeof slide !== 'object' || slide === null) {
    return [{ path, message: 'Slide must be an object' }]
  }

  const s = slide as { type?: unknown }

  if (!isValidSlideType(s.type)) {
    return [{ path: `${path}.type`, message: `Invalid slide type. Must be one of: ${VALID_SLIDE_TYPES.join(', ')}` }]
  }

  switch (s.type) {
    case 'title':
      return validateTitleSlide(slide, path)
    case 'content':
      return validateContentSlide(slide, path)
    case 'code-demo':
      return validateCodeDemoSlide(slide, path)
    case 'flowchart':
      return validateFlowChartSlide(slide, path)
    case 'animation-demo':
      return validateAnimationDemoSlide(slide, path)
    case 'tech-stack':
      return validateTechStackSlide(slide, path)
    case 'ai-workflow':
      return validateAIWorkflowSlide(slide, path)
    default:
      return [{ path: `${path}.type`, message: 'Unknown slide type' }]
  }
}

export function validatePresentationConfig(config: unknown): ValidationResult {
  const errors: ValidationError[] = []

  if (typeof config !== 'object' || config === null) {
    return { valid: false, errors: [{ path: '', message: 'Config must be an object' }] }
  }

  const c = config as PresentationConfig

  if (typeof c.title !== 'string' || c.title.trim() === '') {
    errors.push({ path: 'title', message: 'Title is required' })
  }

  if (typeof c.author !== 'string') {
    errors.push({ path: 'author', message: 'Author is required' })
  }

  if (typeof c.date !== 'string') {
    errors.push({ path: 'date', message: 'Date is required' })
  }

  if (c.theme !== undefined && !['dark', 'light'].includes(c.theme)) {
    errors.push({ path: 'theme', message: 'Theme must be "dark" or "light"' })
  }

  if (!Array.isArray(c.slides)) {
    errors.push({ path: 'slides', message: 'Slides is required and must be an array' })
  } else {
    c.slides.forEach((slide, index) => {
      errors.push(...validateSlideConfig(slide, index))
    })
  }

  return { valid: errors.length === 0, errors }
}

// ========== 序列化/反序列化 ==========

export function serializeConfig(config: PresentationConfig, pretty = true): string {
  return JSON.stringify(config, null, pretty ? 2 : 0)
}

export function deserializeConfig(json: string): PresentationConfig {
  const parsed = JSON.parse(json)
  const result = validatePresentationConfig(parsed)
  
  if (!result.valid) {
    const errorMessages = result.errors.map(e => `${e.path}: ${e.message}`).join('\n')
    throw new Error(`Invalid configuration:\n${errorMessages}`)
  }
  
  return parsed as PresentationConfig
}

// ========== 解析配置 ==========

export function parseSlideConfig(config: unknown): SlideConfig {
  if (typeof config !== 'object' || config === null) {
    throw new Error('Slide config must be an object')
  }

  const errors = validateSlideConfig(config, 0)
  if (errors.length > 0) {
    const errorMessages = errors.map(e => `${e.path}: ${e.message}`).join('\n')
    throw new Error(`Invalid slide configuration:\n${errorMessages}`)
  }

  return config as SlideConfig
}
