/**
 * 交互式技术演示类型定义
 */

// 演示模块类型
export type DemoModule = 
  | 'animations'      // GSAP 动画效果
  | 'dock'            // Dock 栏实现
  | 'portfolio'       // 3D 卡片作品集
  | 'ai-assistant'    // AI 助手系统
  | 'ai-writing'      // AI 辅助写作
  | 'ai-recommend'    // AI 文章推荐
  | 'ai-learning'     // AI 学习助手
  | 'data-flow'       // 前后端数据流
  | 'backend-crud'    // 后端 CRUD 操作

// 模块配置
export interface ModuleConfig {
  id: DemoModule
  title: string
  subtitle: string
  icon: string
  color: string
}

// 代码片段
export interface CodeSnippet {
  filename: string
  language: string
  code: string
  highlights?: number[]  // 高亮行
}

// 动画步骤
export interface AnimationStep {
  id: string
  label: string
  description: string
}

// 数据流节点
export interface DataFlowNode {
  id: string
  label: string
  type: 'client' | 'server' | 'database' | 'ai'
  x: number
  y: number
}

// 数据流连接
export interface DataFlowEdge {
  from: string
  to: string
  label?: string
  animated?: boolean
}

// CRUD 操作
export interface CrudOperation {
  type: 'create' | 'read' | 'update' | 'delete'
  endpoint: string
  method: string
  body?: object
  response?: object
}
