<script setup lang="ts">
import { computed } from 'vue'

type NodeKey = 'luminous' | 'evolution' | 'archive'

const route = useRoute()

const isNodeKey = (value: unknown): value is NodeKey => {
  return value === 'evolution' || value === 'archive' || value === 'luminous'
}

const node = computed<NodeKey>(() => {
  const value = route.params.node
  if (isNodeKey(value)) {
    return value
  }
  throw createError({
    statusCode: 404,
    statusMessage: 'Project archive not found',
  })
})

const records: Record<NodeKey, { title: string; tags: string[]; desc: string; status: string }> = {
  luminous: {
    title: 'Luminous (光之实验场)',
    tags: ['Java', 'Kotlin', '独立全栈'],
    desc: '它对应的是“把未完成的事真正做完”这条主线。这个项目不再只追求快速出结果，而是把可维护性、复盘能力和长期迭代放进同一套工程里。',
    status: '[Status: Online]'
  },
  evolution: {
    title: '未完的重铸',
    tags: ['重构', '架构迁移', '工程化'],
    desc: '这里记录一次“有脚手架的重做”：不再用死记硬背式推进，而是先补前置知识，再逐层拆解问题。重铸的目标不是炫技，而是减少未来的失控感。',
    status: '[Status: Rebuilding]'
  },
  archive: {
    title: '数字档案',
    tags: ['Vue 3', '设计片段', '迭代证据'],
    desc: '这部分不是作品展柜，而是决策档案：为什么当时切技术栈、为什么后来回头补课、为什么有些尝试中途止损。每条记录都用来校正下一次选择。',
    status: '[Status: Curating]'
  }
}
</script>

<template>
  <div class="terminal-overlay">
    <NuxtLink to="/" class="abort-btn mono-text">< 终止连接 (ABORT)</NuxtLink>
    <div class="content-box mono-text">
       <h2 class="title">[ 项目档案 / ARCHIVES ]</h2>
       <p class="subtitle">> Accessing project signals and archived experiments...</p>
       
       <div class="data-record">
         <h3>> {{ records[node].title }}</h3>
         <div class="tags">
           <span v-for="tag in records[node].tags" :key="tag" class="tag">{{ tag }}</span>
         </div>
         <p>{{ records[node].desc }}</p>
         <p class="dim">{{ records[node].status }}</p>
       </div>
    </div>
  </div>
</template>

<style scoped>
.terminal-overlay {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(240, 244, 244, 0.85); /* Light Morandi glass */
  backdrop-filter: blur(8px);
  z-index: 100;
  padding: 4rem;
  overflow-y: auto;
  animation: static-fade 0.5s ease-out;
}

@keyframes static-fade {
  from { opacity: 0.1; filter: contrast(200%) brightness(200%); }
  to { opacity: 1; filter: none; }
}

.abort-btn {
  display: inline-block;
  color: var(--color-signal);
  font-size: 0.9rem;
  margin-bottom: 3rem;
  border-bottom: 1px dotted var(--color-signal);
}
.abort-btn:hover {
  text-shadow: 0 0 10px rgba(212, 140, 132, 0.5);
}

.content-box {
  max-width: 800px;
  margin: 0 auto;
}

.title {
  color: var(--color-text-primary);
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
  letter-spacing: 2px;
}

.subtitle {
  color: var(--color-text-secondary);
  font-size: 0.85rem;
  margin-bottom: 3rem;
}

.data-record {
  border-left: 2px solid var(--color-border);
  padding: 1rem 2rem;
  margin-bottom: 2.5rem;
  transition: border-color 0.3s;
}

.data-record:hover {
  border-left-color: var(--color-text-secondary);
}

.data-record h3 {
  color: var(--color-accent);
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
}

.tags {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.tag {
  background: rgba(96, 128, 128, 0.1);
  color: var(--color-text-secondary);
  padding: 2px 6px;
  font-size: 0.75rem;
}

p { color: var(--color-text-primary); line-height: 1.8; margin-bottom: 1rem; font-size: 0.9rem; }
.dim { color: var(--color-text-secondary); }
</style>
