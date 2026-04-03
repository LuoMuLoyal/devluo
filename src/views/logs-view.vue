<script setup lang="ts">
import SignalText from '@/components/signal-text.vue'
</script>

<template>
  <div class="terminal-overlay">
    <router-link to="/" class="abort-btn mono-text">< 终止解码 (ABORT)</router-link>
    <div class="content-box mono-text">
       <h2 class="title">[ 漫游记录 / RECORDS ]</h2>
       <p class="subtitle">> Decrypting transmission history...</p>
       
       <div class="timeline">
         <div class="t-item">
           <span class="t-date">> 现在</span>
           <p class="t-content">“你可以建造整个系统，但让它上线对外服务的那一刻，就意味着它不再只属于你。”<br>这是我目前躲藏与流浪的边界。</p>
         </div>
         <div class="t-item">
           <span class="t-date">> 过去</span>
           <p class="t-content">“前端、后端、数据库。因为期待落空过，所以干脆不期待，建立了一个只有自己才能进入的完整世界。”</p>
         </div>
         <div class="t-item">
           <span class="t-date">> 起点</span>
           <p class="t-content">“最开始的提问，就来自于《寻》的‘一个人难免崇拜流浪，却变成和自己的迷藏’。”</p>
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


