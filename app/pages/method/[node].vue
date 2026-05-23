<script setup lang="ts">
import { computed } from 'vue'

type NodeKey = 'fortress' | 'os'

const route = useRoute()

const isNodeKey = (value: unknown): value is NodeKey => {
  return value === 'os' || value === 'fortress'
}

const node = computed<NodeKey>(() => {
  const value = route.params.node
  if (isNodeKey(value)) {
    return value
  }
  throw createError({
    statusCode: 404,
    statusMessage: 'Methodology entry not found',
  })
})

const protocols: Record<NodeKey, { title: string; desc: string }> = {
  fortress: {
    title: '[ 单人营地 / Fortress ]',
    desc: '营地策略的核心不是“一个人全做”，而是先把关键环节跑通。先可交付，再谈扩张，这样即使在不确定环境里也不会被焦虑拖垮。'
  },
  os: {
    title: '[ 绝对掌控 / Operating Self ]',
    desc: '掌控不是控制别人，而是对结果负责。把全链路做过一遍后，我更清楚哪里需要深耕、哪里可以协作，避免用情绪做技术决策。'
  }
}
</script>

<template>
  <div class="terminal-overlay">
    <NuxtLink to="/" class="abort-btn mono-text">< 退出系统 (QUIT)</NuxtLink>
    <div class="content-box mono-text">
       <h2 class="title">[ 方法档案 / METHODOLOGY ]</h2>
       <p class="subtitle">> Reviewing the rules that keep work moving forward...</p>
       
       <div class="protocol-grid">
         <div class="protocol-card">
           <h3 class="p-title">{{ protocols[node].title }}</h3>
           <p class="p-desc">{{ protocols[node].desc }}</p>
         </div>
         <div class="protocol-card">
           <h3 class="p-title">[ 沙之代码: 未完的重塑 ]</h3>
           <p class="p-desc">
             以前我会因为时间压力临时切技术路线，现在我会先定义目标，再选实现。<br/>
             重塑的意义不在“证明我能”，而在于确认这条路径真的适配长期投入。<br/>
             当方法稳定下来，焦虑才会从“我要不要继续”变成“我下一步做什么”。
           </p>
         </div>
         <div class="protocol-card">
           <h3 class="p-title">[ 卡在上线: 迈出营地的恐惧 ]</h3>
           <p class="p-desc">
             真正困难的不是写完功能，而是把它交给真实世界。<br/>
             上线意味着接受反馈、接受不完美，也接受“我不能掌控所有变量”。<br/>
             所以方法不是逃避，而是拆步骤推进：先可访问，再稳定，再优化。
           </p>
         </div>
       </div>
    </div>
  </div>
</template>

<style scoped>
/* Common styles matching projects view */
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
.abort-btn:hover { text-shadow: 0 0 10px rgba(212, 140, 132, 0.5); }

.content-box { max-width: 800px; margin: 0 auto; }
.title { color: var(--color-text-primary); font-size: 1.5rem; letter-spacing: 2px; }
.subtitle { color: var(--color-text-secondary); font-size: 0.85rem; margin-bottom: 3rem; margin-top: 0.5rem; }

/* Protocol specific */
.protocol-grid {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

.protocol-card {
  border: 1px solid var(--color-border);
  background: rgba(255, 255, 255, 0.4);
  padding: 2rem;
  position: relative;
  overflow: hidden;
  transition: border-color 0.3s;
}

.protocol-card:hover {
  border-color: var(--color-text-secondary);
}

.protocol-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; width: 4px; height: 100%;
  background: var(--color-signal);
  opacity: 0.5;
}

.p-title {
  color: var(--color-text-primary);
  font-size: 1.1rem;
  margin-bottom: 1rem;
  letter-spacing: 1px;
}

.p-desc {
  color: var(--color-text-secondary);
  font-size: 0.9rem;
  line-height: 1.8;
}
</style>
