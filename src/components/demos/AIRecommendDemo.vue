<script setup lang="ts">
import { ref } from 'vue'
import CodePanel from '@/components/CodePanel.vue'

const articles = [
  { id: 1, title: 'Vue 3 Composition API 入门', slug: 'vue3-composition', summary: 'Vue 3 核心特性详解' },
  { id: 2, title: 'GSAP 动画实战指南', slug: 'gsap-guide', summary: '前端动画库使用教程' },
  { id: 3, title: 'TypeScript 类型体操', slug: 'typescript-types', summary: '高级类型技巧' },
  { id: 4, title: 'Prisma ORM 入门', slug: 'prisma-orm', summary: '现代数据库操作' },
]

const userQuery = ref('')
const matchedArticles = ref<typeof articles>([])
const isSearching = ref(false)
const showProcess = ref(false)

async function searchArticles() {
  if (!userQuery.value.trim()) return
  
  isSearching.value = true
  showProcess.value = true
  matchedArticles.value = []
  
  // 模拟 AI 匹配过程
  await new Promise(r => setTimeout(r, 800))
  
  const query = userQuery.value.toLowerCase()
  const matched = articles.filter(a => 
    a.title.toLowerCase().includes(query) ||
    a.summary.toLowerCase().includes(query) ||
    (query.includes('vue') && a.slug.includes('vue')) ||
    (query.includes('动画') && a.slug.includes('gsap')) ||
    (query.includes('ts') && a.slug.includes('typescript'))
  )
  
  // 如果没有精确匹配，返回相关推荐
  matchedArticles.value = matched.length > 0 ? matched : articles.slice(0, 2)
  isSearching.value = false
}

const codeExample = `// AI 文章推荐 - 构建系统提示
function buildSystemPrompt(): string {
  // 将文章列表注入到 AI 上下文
  const articleList = articles.value.map(a => 
    \`- 《\${a.title}》(slug: \${a.slug})\${a.summary ? \`: \${a.summary}\` : ''}\`
  ).join('\\n')
  
  return \`你是一个博客 AI 助手，帮助用户推荐文章。

博客文章列表：
\${articleList}

规则：
1. 根据用户问题，从列表中选择相关文章推荐
2. 推荐时使用格式：[文章标题](/blog/slug)
3. 解释为什么推荐这些文章
4. 使用中文回答\`
}

// 发送消息并获取推荐
async function sendMessage(content: string) {
  const history: ChatMessage[] = [
    { role: 'system', content: buildSystemPrompt() },
    ...messages.value.map(m => ({
      role: m.role,
      content: m.content
    }))
  ]

  await streamChat(
    history,
    (chunk) => {
      // 实时显示 AI 回复
      currentMessage.value += chunk
    },
    () => {
      // 完成后解析文章链接
      parseArticleLinks(currentMessage.value)
    }
  )
}

// 点击链接跳转
function handleContentClick(e: MouseEvent) {
  const target = e.target as HTMLElement
  if (target.tagName === 'A') {
    const href = target.getAttribute('href')
    if (href?.startsWith('/blog/')) {
      e.preventDefault()
      router.push(href)
    }
  }
}`
</script>

<template>
  <div class="ai-recommend-demo">
    <div class="preview-section">
      <div class="search-container">
        <div class="search-header">
          <h3>🔍 AI 智能文章推荐</h3>
          <p>输入你想了解的内容，AI 会推荐相关文章</p>
        </div>

        <div class="search-box">
          <input 
            v-model="userQuery"
            @keydown.enter="searchArticles"
            placeholder="例如：我想学习 Vue 3"
          />
          <button @click="searchArticles" :disabled="isSearching">
            {{ isSearching ? '搜索中...' : '搜索' }}
          </button>
        </div>

        <!-- 匹配过程可视化 -->
        <div v-if="showProcess" class="match-process">
          <div class="process-step" :class="{ active: isSearching || matchedArticles.length > 0 }">
            <div class="step-dot"></div>
            <span>解析用户意图</span>
          </div>
          <div class="process-line" :class="{ active: matchedArticles.length > 0 }"></div>
          <div class="process-step" :class="{ active: matchedArticles.length > 0 }">
            <div class="step-dot"></div>
            <span>匹配文章库</span>
          </div>
          <div class="process-line" :class="{ active: matchedArticles.length > 0 }"></div>
          <div class="process-step" :class="{ active: matchedArticles.length > 0 }">
            <div class="step-dot"></div>
            <span>生成推荐</span>
          </div>
        </div>

        <!-- 推荐结果 -->
        <div v-if="matchedArticles.length > 0" class="results">
          <h4>📚 为你推荐</h4>
          <div class="article-list">
            <a 
              v-for="article in matchedArticles"
              :key="article.id"
              class="article-card"
              :href="`/blog/${article.slug}`"
            >
              <div class="article-title">{{ article.title }}</div>
              <div class="article-summary">{{ article.summary }}</div>
              <div class="article-link">/blog/{{ article.slug }} →</div>
            </a>
          </div>
        </div>

        <!-- 文章库预览 -->
        <div class="article-db">
          <h4>📖 文章库 ({{ articles.length }} 篇)</h4>
          <div class="db-items">
            <div v-for="a in articles" :key="a.id" class="db-item">
              <span class="db-title">{{ a.title }}</span>
              <span class="db-slug">{{ a.slug }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="code-section">
      <CodePanel 
        :code="codeExample"
        filename="GlobalAI.vue"
        language="typescript"
      />
    </div>
  </div>
</template>

<style scoped>
.ai-recommend-demo {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
  height: 100%;
  padding: 0.75rem;
}

.preview-section { display: flex; flex-direction: column; }

.search-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 0.5rem;
  padding: 0.75rem;
  overflow-y: auto;
}

.search-header { text-align: center; }
.search-header h3 { font-size: 0.9rem; color: var(--text-primary); margin-bottom: 0.25rem; }
.search-header p { color: var(--text-secondary); font-size: 0.65rem; }

.search-box { display: flex; gap: 0.35rem; }
.search-box input {
  flex: 1;
  padding: 0.4rem 0.6rem;
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid var(--glass-border);
  border-radius: 0.3rem;
  color: var(--text-primary);
  font-size: 0.7rem;
}
.search-box input:focus { outline: none; border-color: var(--accent); }
.search-box button {
  padding: 0.4rem 0.75rem;
  background: var(--accent);
  border: none;
  border-radius: 0.3rem;
  color: white;
  font-size: 0.7rem;
  cursor: pointer;
}
.search-box button:disabled { opacity: 0.6; }

.match-process {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.3rem;
  padding: 0.4rem;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 0.3rem;
}

.process-step { display: flex; align-items: center; gap: 0.25rem; opacity: 0.4; }
.process-step.active { opacity: 1; }
.step-dot { width: 6px; height: 6px; background: var(--accent); border-radius: 50%; }
.process-step span { font-size: 0.55rem; color: var(--text-secondary); }
.process-line { width: 20px; height: 2px; background: var(--glass-border); }
.process-line.active { background: var(--accent); }

.results h4, .article-db h4 { font-size: 0.7rem; color: var(--text-primary); margin-bottom: 0.4rem; }
.article-list { display: flex; flex-direction: column; gap: 0.4rem; }

.article-card {
  display: block;
  padding: 0.5rem;
  background: rgba(59, 130, 246, 0.1);
  border: 1px solid rgba(59, 130, 246, 0.3);
  border-radius: 0.4rem;
  text-decoration: none;
}
.article-card:hover { background: rgba(59, 130, 246, 0.15); transform: translateX(2px); }
.article-title { color: var(--text-primary); font-weight: 500; font-size: 0.7rem; margin-bottom: 0.15rem; }
.article-summary { color: var(--text-secondary); font-size: 0.6rem; margin-bottom: 0.25rem; }
.article-link { color: var(--accent); font-size: 0.55rem; font-family: monospace; }

.article-db { margin-top: auto; padding-top: 0.5rem; border-top: 1px solid var(--glass-border); }
.db-items { display: flex; flex-direction: column; gap: 0.25rem; }
.db-item { display: flex; justify-content: space-between; align-items: center; padding: 0.3rem 0.4rem; background: rgba(255, 255, 255, 0.03); border-radius: 0.25rem; font-size: 0.6rem; }
.db-title { color: var(--text-primary); }
.db-slug { color: var(--text-secondary); font-family: monospace; font-size: 0.55rem; }

.code-section { height: 100%; overflow: hidden; }
</style>
