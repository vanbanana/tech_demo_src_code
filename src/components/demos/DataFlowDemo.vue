<script setup lang="ts">
import { ref } from 'vue'
import gsap from 'gsap'
import CodePanel from '@/components/CodePanel.vue'

type FlowStep = 'idle' | 'request' | 'server' | 'database' | 'response' | 'render'

const currentStep = ref<FlowStep>('idle')
const isPlaying = ref(false)
const requestData = ref('')
const responseData = ref('')

const steps: { id: FlowStep; label: string; icon: string }[] = [
  { id: 'idle', label: '用户操作', icon: '👆' },
  { id: 'request', label: 'HTTP 请求', icon: '📤' },
  { id: 'server', label: '服务器处理', icon: '⚙️' },
  { id: 'database', label: '数据库查询', icon: '🗄️' },
  { id: 'response', label: '返回响应', icon: '📥' },
  { id: 'render', label: '渲染页面', icon: '🖥️' },
]

async function playFlow() {
  if (isPlaying.value) return
  isPlaying.value = true
  
  // 1. 用户点击
  currentStep.value = 'idle'
  await delay(500)
  
  // 2. 发送请求
  currentStep.value = 'request'
  requestData.value = 'GET /api/articles'
  animatePacket('client', 'server')
  await delay(800)
  
  // 3. 服务器处理
  currentStep.value = 'server'
  requestData.value = 'Express 路由处理'
  await delay(600)
  
  // 4. 数据库查询
  currentStep.value = 'database'
  requestData.value = 'SELECT * FROM articles'
  animatePacket('server', 'database')
  await delay(800)
  
  // 5. 返回响应
  currentStep.value = 'response'
  responseData.value = '{ data: [...], meta: {...} }'
  animatePacket('database', 'server')
  await delay(500)
  animatePacket('server', 'client')
  await delay(800)
  
  // 6. 渲染页面
  currentStep.value = 'render'
  responseData.value = '更新 Vue 响应式数据'
  await delay(1000)
  
  isPlaying.value = false
}

function delay(ms: number) {
  return new Promise(r => setTimeout(r, ms))
}

function animatePacket(from: string, to: string) {
  const packet = document.querySelector('.data-packet') as HTMLElement
  if (!packet) return
  
  const positions: Record<string, { x: number; y: number }> = {
    client: { x: 80, y: 100 },
    server: { x: 250, y: 100 },
    database: { x: 420, y: 100 },
  }
  
  const fromPos = positions[from]
  const toPos = positions[to]
  if (!fromPos || !toPos) return
  
  gsap.fromTo(packet,
    { x: fromPos.x, y: fromPos.y, opacity: 1, scale: 1 },
    { x: toPos.x, y: toPos.y, duration: 0.6, ease: 'power2.inOut' }
  )
}

const codeExample = `// 前端 API 调用
import { api } from '@/utils/http'

// 获取文章列表
async function fetchArticles() {
  const res = await api.get<Article[]>('/articles', {
    page: 1,
    pageSize: 10
  })
  articles.value = res.data
}

// Axios 实例配置
const http = axios.create({
  baseURL: \`\${API_URL}/api\`,
  timeout: 10000,
  withCredentials: true,  // 携带 Cookie
})

// 响应拦截器
http.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error('API Error:', error)
    return Promise.reject(error)
  }
)

// 后端路由处理
router.get('/articles', async (req, res) => {
  const { page = 1, pageSize = 10 } = req.query
  
  const [articles, total] = await Promise.all([
    prisma.article.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.article.count({ where: { status: 'PUBLISHED' } })
  ])

  res.json({
    data: articles,
    meta: { pagination: { page, pageSize, total } }
  })
})`
</script>

<template>
  <div class="data-flow-demo">
    <div class="preview-section">
      <div class="flow-header">
        <h3>🔄 前后端数据流可视化</h3>
        <button class="play-btn" @click="playFlow" :disabled="isPlaying">
          {{ isPlaying ? '播放中...' : '▶ 播放流程' }}
        </button>
      </div>

      <div class="flow-diagram">
        <!-- 节点 -->
        <div class="node client" :class="{ active: ['idle', 'render'].includes(currentStep) }">
          <div class="node-icon">🖥️</div>
          <div class="node-label">前端 (Vue)</div>
        </div>

        <div class="node server" :class="{ active: ['request', 'server', 'response'].includes(currentStep) }">
          <div class="node-icon">⚙️</div>
          <div class="node-label">后端 (Express)</div>
        </div>

        <div class="node database" :class="{ active: currentStep === 'database' }">
          <div class="node-icon">🗄️</div>
          <div class="node-label">数据库 (PostgreSQL)</div>
        </div>

        <!-- 连接线 -->
        <svg class="connections" viewBox="0 0 500 200">
          <line x1="120" y1="100" x2="210" y2="100" class="connection" :class="{ active: ['request', 'response'].includes(currentStep) }" />
          <line x1="290" y1="100" x2="380" y2="100" class="connection" :class="{ active: currentStep === 'database' }" />
        </svg>

        <!-- 数据包动画 -->
        <div class="data-packet" v-show="isPlaying && !['idle', 'render'].includes(currentStep)">
          📦
        </div>
      </div>

      <!-- 步骤指示器 -->
      <div class="steps-indicator">
        <div 
          v-for="step in steps" 
          :key="step.id"
          class="step"
          :class="{ active: currentStep === step.id }"
        >
          <span class="step-icon">{{ step.icon }}</span>
          <span class="step-label">{{ step.label }}</span>
        </div>
      </div>

      <!-- 当前数据 -->
      <div class="current-data">
        <div class="data-box request">
          <label>请求</label>
          <code>{{ requestData || '-' }}</code>
        </div>
        <div class="data-box response">
          <label>响应</label>
          <code>{{ responseData || '-' }}</code>
        </div>
      </div>
    </div>

    <div class="code-section">
      <CodePanel 
        :code="codeExample"
        filename="api.ts"
        language="typescript"
      />
    </div>
  </div>
</template>

<style scoped>
.data-flow-demo {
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

.flow-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.flow-header h3 {
  font-size: 1rem;
  color: var(--text-primary);
}

.play-btn {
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

.flow-diagram {
  position: relative;
  height: 150px;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 0.75rem;
  padding: 0.75rem;
}

.node {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  padding: 0.625rem;
  background: rgba(255, 255, 255, 0.05);
  border: 2px solid var(--glass-border);
  border-radius: 0.625rem;
  transition: all 0.3s;
}

.node.active {
  border-color: var(--accent);
  background: rgba(59, 130, 246, 0.1);
  box-shadow: 0 0 15px rgba(59, 130, 246, 0.3);
}

.node.client { left: 20px; top: 50%; transform: translateY(-50%); }
.node.server { left: 50%; top: 50%; transform: translate(-50%, -50%); }
.node.database { right: 20px; top: 50%; transform: translateY(-50%); }

.node-icon {
  font-size: 1.5rem;
}

.node-label {
  font-size: 0.6rem;
  color: var(--text-secondary);
  white-space: nowrap;
}

.connections {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.connection {
  stroke: var(--glass-border);
  stroke-width: 2;
  stroke-dasharray: 8 4;
  transition: stroke 0.3s;
}

.connection.active {
  stroke: var(--accent);
  animation: dash 0.5s linear infinite;
}

@keyframes dash {
  to { stroke-dashoffset: -12; }
}

.data-packet {
  position: absolute;
  font-size: 1.25rem;
  pointer-events: none;
  z-index: 10;
}

.steps-indicator {
  display: flex;
  justify-content: space-between;
  padding: 0.625rem;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 0.5rem;
}

.step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.125rem;
  opacity: 0.4;
  transition: opacity 0.3s;
}

.step.active {
  opacity: 1;
}

.step-icon {
  font-size: 1rem;
}

.step-label {
  font-size: 0.55rem;
  color: var(--text-secondary);
}

.current-data {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}

.data-box {
  padding: 0.625rem;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 0.5rem;
}

.data-box label {
  display: block;
  font-size: 0.6rem;
  color: var(--text-secondary);
  text-transform: uppercase;
  margin-bottom: 0.375rem;
}

.data-box code {
  display: block;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.65rem;
  color: var(--text-primary);
  word-break: break-all;
}

.data-box.request code { color: #f59e0b; }
.data-box.response code { color: #10b981; }

.code-section {
  height: 100%;
  overflow: hidden;
}
</style>
