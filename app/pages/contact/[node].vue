<script setup lang="ts">
import { computed } from 'vue'

type NodeKey = 'manual' | 'question' | 'hide'

const route = useRoute()

const isNodeKey = (value: unknown): value is NodeKey => {
  return value === 'question' || value === 'hide' || value === 'manual'
}

const node = computed<NodeKey>(() => {
  const value = route.params.node
  if (isNodeKey(value)) {
    return value
  }
  throw createError({
    statusCode: 404,
    statusMessage: 'Resonance entry not found',
  })
})

const messages: Record<NodeKey, { poem: string; prompt: string }> = {
  manual: {
    poem: '我曾把很多动力寄托在“看见别人前进”这件事上。后来才明白，那个人影可以激励我，但不能替我做决定。真正稳定的节奏，得由自己建立。',
    prompt: '当你不再窥探他人的进度时，你愿意如何定义今天的前进？'
  },
  question: {
    poem: '“与自己迷藏”并不丢人，它只是把那些没说出口的恐惧显影出来：怕落后、怕无用、怕努力没人看见。看清这些之后，选择才开始变得诚实。',
    prompt: '你此刻最想回答的，不是“我够不够好”，而是“我真正要去哪里”吗？'
  },
  hide: {
    poem: '假想敌一直都在，但它不必再是压垮我的阴影。它可以变成校准器：当我动摇时提醒我回到行动，而不是沉在比较里。',
    prompt: '你现在最该对齐的，是别人的速度，还是自己的方向感？'
  }
}
</script>

<template>
  <div class="terminal-overlay">
    <NuxtLink to="/" class="abort-btn mono-text">< 断开感应 (DISCONNECT)</NuxtLink>
    <div class="content-box mono-text">
       <h2 class="title">[ 频率共鸣 / RESONANCE ]</h2>
       <p class="subtitle">> Listening for signals worth answering...</p>
       
       <div class="contact-card">
         <p class="desc poetic-desc">
          {{ messages[node].poem }}
         </p>
         
         <div class="status-terminal">
           <p class="blink">> 灵魂拷问: <br/>{{ messages[node].prompt }}</p>
           <div class="leave-mark mt-4">
             <span class="label">向我发来你的回声：</span>
             <span class="value"><a href="mailto:luo2508015296@outlook.com">luo2508015296@outlook.com</a></span>
           </div>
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

/* Contact specific */
.contact-card {
  border: 1px dashed var(--color-border);
  padding: 3rem;
  position: relative;
  background: rgba(255, 255, 255, 0.4);
}

.desc {
  color: var(--color-text-secondary);
  margin-bottom: 3rem;
  font-size: 0.9rem;
}

.poetic-desc {
  font-size: 1rem;
  line-height: 2;
  color: var(--color-text-primary);
  letter-spacing: 1px;
}

.leave-mark {
  margin-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.label {
  color: var(--color-text-secondary);
  display: inline-block;
  font-size: 0.85rem;
}

.value a {
  color: var(--color-text-primary);
  border-bottom: 1px solid var(--color-border);
  font-size: 1.1rem;
}
.value a:hover {
  text-shadow: 0 0 10px rgba(255,255,255,0.5);
  border-color: var(--color-text-primary);
}

.status-terminal {
  margin-top: 4rem;
  padding-top: 2rem;
  border-top: 1px dashed var(--color-border);
}

.blink {
  color: var(--color-signal);
  animation: txt-blink 2s infinite step-end;
}

@keyframes txt-blink {
  0%, 100% { opacity: 1; text-shadow: 0 0 5px rgba(212, 140, 132, 0.4); }
  50% { opacity: 0.4; text-shadow: none; }
}
</style>
