<script setup lang="ts">
import { ref, reactive } from 'vue'
import gsap from 'gsap'
import CodePanel from '@/components/CodePanel.vue'

type FlowStep = 'input' | 'api' | 'controller' | 'prisma' | 'db' | null

interface Article {
  id: number
  title: string
  content: string
  status: string
}

const currentStep = ref<FlowStep>(null)
const isAnimating = ref(false)
const logs = ref<string[]>([])
const showModal = ref(false)
const modalMode = ref<'create' | 'edit'>('create')
const editingId = ref<number | null>(null)
const currentQuery = ref('')
const form = reactive({ title: '', content: '' })

const articles = reactive<Article[]>([
  { id: 1, title: '博客架构设计', content: '系统架构介绍', status: 'PUBLISHED' },
])

let nextId = 2

function log(msg: string) {
  logs.value.push(new Date().toLocaleTimeString() + ' ' + msg)
  if (logs.value.length > 5) logs.value.shift()
}

function delay(ms: number) { return new Promise(r => setTimeout(r, ms)) }

function animateStep(step: FlowStep) {
  currentStep.value = step
  if (!step) return
  const el = document.querySelector('.n-' + step)
  if (el) gsap.fromTo(el, { scale: 1 }, { scale: 1.1, duration: 0.15, yoyo: true, repeat: 1 })
}

function openCreate() {
  form.title = ''
  form.content = ''
  modalMode.value = 'create'
  editingId.value = null
  showModal.value = true
  logs.value = []
  log('打开创建表单')
}

function openEdit(article: Article) {
  form.title = article.title
  form.content = article.content
  modalMode.value = 'edit'
  editingId.value = article.id
  showModal.value = true
  logs.value = []
  log('编辑文章 #' + article.id)
}

async function submitForm() {
  if (!form.title.trim() || isAnimating.value) return
  showModal.value = false
  isAnimating.value = true

  const isCreate = modalMode.value === 'create'
  const method = isCreate ? 'POST' : 'PUT'
  const endpoint = isCreate ? '/api/articles' : '/api/articles/' + editingId.value

  log((isCreate ? '创建' : '更新') + ': "' + form.title + '"')
  animateStep('input')
  await delay(400)

  log(method + ' ' + endpoint)
  animateStep('api')
  currentQuery.value = method + ' ' + endpoint
  await delay(400)

  log('验证数据...')
  animateStep('controller')
  await delay(400)

  log('构建查询...')
  animateStep('prisma')
  currentQuery.value = isCreate 
    ? 'prisma.article.create({ title: "' + form.title + '" })'
    : 'prisma.article.update({ id: ' + editingId.value + ', title: "' + form.title + '" })'
  await delay(400)

  log('执行 ' + (isCreate ? 'INSERT' : 'UPDATE') + '...')
  animateStep('db')
  currentQuery.value = isCreate
    ? "INSERT INTO articles (title, content) VALUES ('" + form.title + "', '" + form.content + "')"
    : "UPDATE articles SET title='" + form.title + "' WHERE id=" + editingId.value
  await delay(500)

  if (isCreate) {
    articles.push({ id: nextId++, title: form.title, content: form.content, status: 'DRAFT' })
    log('创建成功!')
  } else {
    const a = articles.find(x => x.id === editingId.value)
    if (a) { a.title = form.title; a.content = form.content }
    log('更新成功!')
  }

  currentStep.value = null
  currentQuery.value = ''
  isAnimating.value = false
}

const codeExample = `// 创建文章
router.post('/articles', async (req, res) => {
  const { title, content } = req.body
  const article = await prisma.article.create({
    data: { title, content, status: 'DRAFT' }
  })
  res.status(201).json({ data: article })
})

// 更新文章  
router.put('/articles/:id', async (req, res) => {
  const { id } = req.params
  const { title, content } = req.body
  const article = await prisma.article.update({
    where: { id: Number(id) },
    data: { title, content }
  })
  res.json({ data: article })
})`
</script>

<template>
  <div class="demo">
    <div class="left">
      <div class="header">
        <h3>CRUD 数据流可视化</h3>
        <button class="btn-create" @click="openCreate" :disabled="isAnimating">+ 创建文章</button>
      </div>

      <div v-if="showModal" class="modal" @click.self="showModal = false">
        <div class="modal-box">
          <h4>{{ modalMode === 'create' ? '创建文章' : '编辑文章' }}</h4>
          <div class="field">
            <label>标题</label>
            <input v-model="form.title" placeholder="输入文章标题..." />
          </div>
          <div class="field">
            <label>内容</label>
            <textarea v-model="form.content" placeholder="输入文章内容..." rows="3"></textarea>
          </div>
          <div class="btns">
            <button class="btn-cancel" @click="showModal = false">取消</button>
            <button class="btn-submit" @click="submitForm" :disabled="!form.title.trim()">
              {{ modalMode === 'create' ? '创建' : '保存' }}
            </button>
          </div>
        </div>
      </div>

      <div class="flow">
        <div class="nodes">
          <div class="node n-input" :class="{ on: currentStep === 'input' }">👤<span>用户输入</span></div>
          <span class="arr">→</span>
          <div class="node n-api" :class="{ on: currentStep === 'api' }">🌐<span>API</span></div>
          <span class="arr">→</span>
          <div class="node n-controller" :class="{ on: currentStep === 'controller' }">⚙️<span>Controller</span></div>
          <span class="arr">→</span>
          <div class="node n-prisma" :class="{ on: currentStep === 'prisma' }">🔷<span>Prisma</span></div>
          <span class="arr">→</span>
          <div class="node n-db" :class="{ on: currentStep === 'db' }">🐘<span>PostgreSQL</span></div>
        </div>
        <div class="query" v-if="currentQuery"><code>{{ currentQuery }}</code></div>
      </div>

      <div class="table">
        <div class="thead"><span>ID</span><span>标题</span><span>状态</span><span>操作</span></div>
        <div class="tbody">
          <div v-for="a in articles" :key="a.id" class="trow">
            <span>#{{ a.id }}</span>
            <span class="title">{{ a.title }}</span>
            <span class="status" :class="a.status.toLowerCase()">{{ a.status }}</span>
            <button class="btn-edit" @click="openEdit(a)" :disabled="isAnimating">编辑</button>
          </div>
        </div>
      </div>

      <div class="log">
        <div class="log-title">执行日志</div>
        <div class="log-list">
          <div v-for="(m, i) in logs" :key="i">{{ m }}</div>
          <div v-if="!logs.length" class="empty">点击"创建文章"或"编辑"开始演示</div>
        </div>
      </div>
    </div>

    <div class="right">
      <CodePanel :code="codeExample" filename="article.controller.ts" language="typescript" />
    </div>
  </div>
</template>

<style scoped>
.demo { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; height: 100%; padding: 0.75rem; }
.left { display: flex; flex-direction: column; gap: 0.5rem; overflow: hidden; }
.right { height: 100%; overflow: hidden; }

.header { display: flex; justify-content: space-between; align-items: center; }
.header h3 { font-size: 0.9rem; color: var(--text-primary); }
.btn-create { padding: 0.4rem 0.8rem; background: #10b981; border: none; border-radius: 0.3rem; color: white; font-size: 0.75rem; cursor: pointer; }
.btn-create:disabled { opacity: 0.5; }

.modal { position: fixed; inset: 0; background: rgba(0,0,0,0.7); display: flex; align-items: center; justify-content: center; z-index: 100; }
.modal-box { background: var(--bg-secondary); border: 1px solid var(--glass-border); border-radius: 0.75rem; padding: 1.25rem; width: 90%; max-width: 350px; }
.modal-box h4 { font-size: 1rem; color: var(--text-primary); margin-bottom: 1rem; }
.field { margin-bottom: 0.75rem; }
.field label { display: block; font-size: 0.7rem; color: var(--text-secondary); margin-bottom: 0.3rem; }
.field input, .field textarea { width: 100%; padding: 0.6rem; background: rgba(0,0,0,0.3); border: 1px solid var(--glass-border); border-radius: 0.3rem; color: var(--text-primary); font-size: 0.8rem; box-sizing: border-box; }
.field input:focus, .field textarea:focus { outline: none; border-color: var(--accent); }
.btns { display: flex; gap: 0.5rem; justify-content: flex-end; margin-top: 1rem; }
.btn-cancel { padding: 0.5rem 0.75rem; background: transparent; border: 1px solid var(--glass-border); border-radius: 0.3rem; color: var(--text-secondary); font-size: 0.75rem; cursor: pointer; }
.btn-submit { padding: 0.5rem 1rem; background: var(--accent); border: none; border-radius: 0.3rem; color: white; font-size: 0.75rem; cursor: pointer; }
.btn-submit:disabled { opacity: 0.5; }

.flow { padding: 0.6rem; background: var(--glass-bg); border: 1px solid var(--glass-border); border-radius: 0.5rem; }
.nodes { display: flex; align-items: center; justify-content: space-between; gap: 0.2rem; }
.node { display: flex; flex-direction: column; align-items: center; gap: 0.15rem; padding: 0.4rem 0.5rem; background: rgba(255,255,255,0.05); border: 2px solid var(--glass-border); border-radius: 0.4rem; font-size: 1.1rem; transition: all 0.2s; }
.node span { font-size: 0.55rem; color: var(--text-secondary); }
.node.on { border-color: var(--accent); background: rgba(59,130,246,0.15); box-shadow: 0 0 12px rgba(59,130,246,0.5); }
.arr { color: var(--text-secondary); font-size: 0.8rem; }
.query { margin-top: 0.5rem; padding: 0.4rem; background: rgba(0,0,0,0.3); border-radius: 0.3rem; }
.query code { font-family: 'JetBrains Mono', monospace; font-size: 0.6rem; color: #4ade80; word-break: break-all; }

.table { background: var(--glass-bg); border: 1px solid var(--glass-border); border-radius: 0.4rem; overflow: hidden; }
.thead { display: grid; grid-template-columns: 40px 1fr 70px 50px; padding: 0.4rem 0.6rem; background: rgba(0,0,0,0.2); font-size: 0.6rem; color: var(--text-secondary); text-transform: uppercase; }
.tbody { max-height: 100px; overflow-y: auto; }
.trow { display: grid; grid-template-columns: 40px 1fr 70px 50px; padding: 0.4rem 0.6rem; border-bottom: 1px solid var(--glass-border); font-size: 0.7rem; color: var(--text-primary); align-items: center; }
.title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.status { padding: 0.15rem 0.4rem; border-radius: 0.2rem; font-size: 0.55rem; text-align: center; }
.status.published { background: rgba(16,185,129,0.2); color: #10b981; }
.status.draft { background: rgba(245,158,11,0.2); color: #f59e0b; }
.btn-edit { padding: 0.25rem 0.4rem; background: rgba(59,130,246,0.2); border: 1px solid rgba(59,130,246,0.4); border-radius: 0.2rem; color: var(--accent); font-size: 0.6rem; cursor: pointer; }
.btn-edit:disabled { opacity: 0.5; }

.log { flex: 1; min-height: 60px; background: #0d1117; border: 1px solid var(--glass-border); border-radius: 0.4rem; overflow: hidden; display: flex; flex-direction: column; }
.log-title { padding: 0.3rem 0.6rem; background: rgba(0,0,0,0.3); font-size: 0.65rem; color: var(--text-secondary); }
.log-list { flex: 1; padding: 0.4rem 0.6rem; font-family: 'JetBrains Mono', monospace; font-size: 0.6rem; overflow-y: auto; color: #4ade80; }
.empty { color: var(--text-secondary); }
</style>
