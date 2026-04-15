<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

type NodeKey = 'timeline' | 'capsule' | 'wanderers' | 'now' | 'signpost'

const route = useRoute()

const node = computed<NodeKey>(() => {
  const value = String(route.query.node ?? 'timeline')
  if (value === 'capsule' || value === 'wanderers' || value === 'now' || value === 'signpost' || value === 'timeline') {
    return value
  }
  return 'timeline'
})

const entries: Record<NodeKey, { title: string; content: string }> = {
  timeline: {
    title: '03 >> 隐形的阶梯',
    content: '同样是高难度题目，有前置知识时是挑战，没前置知识时是消耗。我开始接受一件事：真正适合自己的路，往往从已有边界继续生长。'
  },
  wanderers: {
    title: '02 >> 无根之木',
    content: '“无根”不是不努力，而是努力没有抓手。那次弃赛之后我学会先问自己三件事：有无基础、能否拆解、是否可持续。'
  },
  capsule: {
    title: '01 >> 对抗熵增',
    content: '我学习的原始动力并不浪漫，更多是“不要停滞”。后来我才发现，这种行动冲动虽然粗糙，却真的能把我从失序里拽出来。'
  },
  now: {
    title: '04 >> 时间空洞',
    content: '当前阶段的关键词是“少徘徊，多推进”。比起追问最优解，我更倾向先完成一个可验证的小闭环，再决定是否继续深挖。'
  },
  signpost: {
    title: '05 >> 无法回头的路标',
    content: '路标不是逼自己冲刺，而是提醒我别把决定权交给情绪噪音。哪怕速度慢一点，也要保持方向稳定。'
  }
}
</script>

<template>
  <div class="terminal-overlay">
    <router-link to="/" class="abort-btn mono-text">< 终止解码 (ABORT)</router-link>
    <div class="content-box mono-text">
       <h2 class="title">[ 漫游记录 / RECORDS ]</h2>
       <p class="subtitle">> Reading the notes left along the way...</p>
       
       <div class="timeline">
         <div class="t-item">
           <span class="t-date">{{ entries[node].title }}</span>
           <p class="t-content">{{ entries[node].content }}</p>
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

/* Timeline specific */
.timeline {
  display: flex;
  flex-direction: column;
  gap: 3rem;
  border-left: 1px solid var(--color-border);
  padding-left: 3rem;
}

.t-item {
  position: relative;
}

.t-item::before {
  content: '';
  position: absolute;
  left: -3.3rem; /* 3rem padding + 0.3rem offset */
  top: 0.3rem;
  width: 10px;
  height: 10px;
  background: var(--color-bg-primary);
  border: 1px solid var(--color-text-secondary);
  border-radius: 50%;
  transition: border-color 0.3s, background 0.3s;
}

.t-item:hover::before {
  background: var(--color-text-primary);
  border-color: var(--color-text-primary);
  box-shadow: 0 0 10px rgba(56, 71, 70, 0.2);
}

.t-date {
  display: block;
  color: var(--color-text-secondary);
  font-size: 0.8rem;
  margin-bottom: 1rem;
}

.t-content {
  color: var(--color-text-primary);
  font-size: 0.95rem;
  line-height: 1.9;
}
</style>


