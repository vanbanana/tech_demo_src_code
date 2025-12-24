<script setup lang="ts">
import { ref } from 'vue'
import CodePanel from '@/components/CodePanel.vue'

type Phase = 'idle' | 'generating' | 'guide_ready' | 'quiz' | 'complete'

const phase = ref<Phase>('idle')
const topic = ref('')
const guideContent = ref('')
const currentQuestionIndex = ref(0)
const score = ref(0)

const mockGuide = `## Vue 3 Composition API 学习指南

### 核心概念
1. **ref** - 创建响应式基本类型
2. **reactive** - 创建响应式对象
3. **computed** - 计算属性
4. **watch** - 侦听器

### 学习路线
1. 理解响应式原理
2. 掌握 setup 函数
3. 学习组合式函数
4. 实战项目练习`

const mockQuiz = [
  {
    question: 'ref 和 reactive 的主要区别是什么？',
    options: ['ref 用于基本类型，reactive 用于对象', '没有区别', 'ref 更快', 'reactive 更简单'],
    correct: 0
  },
  {
    question: 'computed 属性的特点是？',
    options: ['每次都重新计算', '有缓存，依赖不变不重新计算', '只能返回字符串', '不能有参数'],
    correct: 1
  }
]

async function startLearning() {
  if (!topic.value.trim()) return
  
  phase.value = 'generating'
  guideContent.value = ''
  
  // 模拟流式生成
  for (let i = 0; i < mockGuide.length; i++) {
    await new Promise(r => setTimeout(r, 15))
    guideContent.value += mockGuide[i]
  }
  
  phase.value = 'guide_ready'
}

function startQuiz() {
  phase.value = 'quiz'
  currentQuestionIndex.value = 0
  score.value = 0
}

function answerQuestion(optionIndex: number) {
  const currentQuestion = mockQuiz[currentQuestionIndex.value]
  if (currentQuestion && optionIndex === currentQuestion.correct) {
    score.value++
  }
  
  if (currentQuestionIndex.value < mockQuiz.length - 1) {
    currentQuestionIndex.value++
  } else {
    phase.value = 'complete'
  }
}

function reset() {
  phase.value = 'idle'
  topic.value = ''
  guideContent.value = ''
}

const codeExample = `// AI 学习助手状态机
export function useLearningState() {
  const phase = ref<LearningPhase>('idle')
  const messages = ref<Message[]>([])
  const guideContent = ref('')
  const quizData = ref<Quiz | null>(null)

  // 开始生成学习指南
  function startGeneratingGuide(topic: string) {
    setTopic(topic)
    setPhase('generating_guide')
    setLoading(true)
  }

  // 完成学习指南生成
  function completeGuide() {
    setPhase('guide_ready')
    setLoading(false)
  }

  // 开始测验
  function startGeneratingQuiz() {
    setPhase('generating_quiz')
    setLoading(true)
  }

  // 完成测验生成
  function completeQuizGeneration(quiz: Quiz) {
    setQuizData(quiz)
    setPhase('quiz_active')
    setLoading(false)
  }

  return {
    phase, messages, guideContent, quizData,
    startGeneratingGuide, completeGuide,
    startGeneratingQuiz, completeQuizGeneration,
  }
}

// 生成测验 JSON
const systemPrompt = \`基于主题"\${topic}"生成测验。
输出 JSON 格式：
{
  "questions": [
    { 
      "question": "问题", 
      "options": ["A", "B", "C", "D"], 
      "correctIndex": 0,
      "explanation": "解释"
    }
  ]
}\`

const quiz = await generateJSON<Quiz>(messages)`
</script>

<template>
  <div class="ai-learning-demo">
    <div class="preview-section">
      <!-- 状态机可视化 -->
      <div class="state-machine">
        <div class="state" :class="{ active: phase === 'idle' }">空闲</div>
        <div class="arrow">→</div>
        <div class="state" :class="{ active: phase === 'generating' }">生成中</div>
        <div class="arrow">→</div>
        <div class="state" :class="{ active: phase === 'guide_ready' }">指南就绪</div>
        <div class="arrow">→</div>
        <div class="state" :class="{ active: phase === 'quiz' }">测验</div>
        <div class="arrow">→</div>
        <div class="state" :class="{ active: phase === 'complete' }">完成</div>
      </div>

      <div class="learning-container">
        <!-- 空闲状态 -->
        <div v-if="phase === 'idle'" class="phase-idle">
          <div class="input-section">
            <h3>📚 AI 学习助手</h3>
            <p>输入你想学习的主题</p>
            <div class="topic-input">
              <input 
                v-model="topic"
                @keydown.enter="startLearning"
                placeholder="例如：Vue 3 Composition API"
              />
              <button @click="startLearning">开始学习</button>
            </div>
          </div>
        </div>

        <!-- 生成中 -->
        <div v-else-if="phase === 'generating'" class="phase-generating">
          <div class="guide-preview">
            <pre>{{ guideContent }}<span class="cursor">|</span></pre>
          </div>
        </div>

        <!-- 指南就绪 -->
        <div v-else-if="phase === 'guide_ready'" class="phase-ready">
          <div class="guide-preview">
            <pre>{{ guideContent }}</pre>
          </div>
          <button class="quiz-btn" @click="startQuiz">
            开始测验 →
          </button>
        </div>

        <!-- 测验 -->
        <div v-else-if="phase === 'quiz'" class="phase-quiz">
          <div class="quiz-card">
            <div class="quiz-progress">
              问题 {{ currentQuestionIndex + 1 }} / {{ mockQuiz.length }}
            </div>
            <h4>{{ mockQuiz[currentQuestionIndex]?.question }}</h4>
            <div class="options">
              <button 
                v-for="(option, index) in mockQuiz[currentQuestionIndex]?.options"
                :key="index"
                class="option-btn"
                @click="answerQuestion(index)"
              >
                {{ ['A', 'B', 'C', 'D'][index] }}. {{ option }}
              </button>
            </div>
          </div>
        </div>

        <!-- 完成 -->
        <div v-else-if="phase === 'complete'" class="phase-complete">
          <div class="result-card">
            <div class="result-icon">🎉</div>
            <h3>学习完成！</h3>
            <p>得分：{{ score }} / {{ mockQuiz.length }}</p>
            <button @click="reset">重新开始</button>
          </div>
        </div>
      </div>
    </div>

    <div class="code-section">
      <CodePanel 
        :code="codeExample"
        filename="useLearningState.ts"
        language="typescript"
      />
    </div>
  </div>
</template>

<style scoped>
.ai-learning-demo {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
  height: 100%;
  padding: 0.75rem;
}

.preview-section { display: flex; flex-direction: column; gap: 0.5rem; }

.state-machine {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  padding: 0.4rem;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 0.4rem;
}

.state {
  padding: 0.25rem 0.4rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--glass-border);
  border-radius: 0.25rem;
  font-size: 0.55rem;
  color: var(--text-secondary);
}
.state.active { background: var(--accent); border-color: var(--accent); color: white; }
.arrow { color: var(--text-secondary); font-size: 0.65rem; }

.learning-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 0.5rem;
  padding: 0.75rem;
  overflow: hidden;
  min-height: 0;
}

.phase-idle { flex: 1; display: flex; align-items: center; justify-content: center; }
.input-section { text-align: center; }
.input-section h3 { font-size: 1rem; color: var(--text-primary); margin-bottom: 0.25rem; }
.input-section p { color: var(--text-secondary); font-size: 0.7rem; margin-bottom: 0.75rem; }

.topic-input { display: flex; gap: 0.35rem; justify-content: center; }
.topic-input input {
  padding: 0.4rem 0.6rem;
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid var(--glass-border);
  border-radius: 0.3rem;
  color: var(--text-primary);
  font-size: 0.7rem;
  width: 180px;
}
.topic-input input:focus { outline: none; border-color: var(--accent); }
.topic-input button {
  padding: 0.4rem 0.75rem;
  background: var(--accent);
  border: none;
  border-radius: 0.3rem;
  color: white;
  font-size: 0.7rem;
  cursor: pointer;
}

.phase-generating, .phase-ready { flex: 1; display: flex; flex-direction: column; overflow: hidden; min-height: 0; }
.guide-preview { flex: 1; overflow-y: auto; padding: 0.5rem; background: rgba(0, 0, 0, 0.2); border-radius: 0.3rem; }
.guide-preview pre { margin: 0; white-space: pre-wrap; font-family: inherit; font-size: 0.65rem; line-height: 1.4; color: var(--text-primary); }
.cursor { animation: blink 1s infinite; color: var(--accent); }
@keyframes blink { 0%, 50% { opacity: 1; } 51%, 100% { opacity: 0; } }

.quiz-btn {
  margin-top: 0.5rem;
  padding: 0.4rem 0.75rem;
  background: linear-gradient(135deg, #10b981, #059669);
  border: none;
  border-radius: 0.3rem;
  color: white;
  font-size: 0.7rem;
  cursor: pointer;
  align-self: center;
}

.phase-quiz { flex: 1; display: flex; align-items: center; justify-content: center; }
.quiz-card { width: 100%; max-width: 300px; }
.quiz-progress { font-size: 0.6rem; color: var(--text-secondary); margin-bottom: 0.5rem; }
.quiz-card h4 { font-size: 0.8rem; color: var(--text-primary); margin-bottom: 0.75rem; }
.options { display: flex; flex-direction: column; gap: 0.4rem; }
.option-btn {
  padding: 0.4rem 0.6rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--glass-border);
  border-radius: 0.3rem;
  color: var(--text-primary);
  font-size: 0.7rem;
  text-align: left;
  cursor: pointer;
}
.option-btn:hover { background: rgba(59, 130, 246, 0.2); border-color: var(--accent); }

.phase-complete { flex: 1; display: flex; align-items: center; justify-content: center; }
.result-card { text-align: center; }
.result-icon { font-size: 2rem; margin-bottom: 0.5rem; }
.result-card h3 { font-size: 1rem; color: var(--text-primary); margin-bottom: 0.25rem; }
.result-card p { color: var(--text-secondary); font-size: 0.75rem; margin-bottom: 0.75rem; }
.result-card button { padding: 0.4rem 0.75rem; background: var(--accent); border: none; border-radius: 0.3rem; color: white; font-size: 0.7rem; cursor: pointer; }

.code-section { height: 100%; overflow: hidden; }
</style>
