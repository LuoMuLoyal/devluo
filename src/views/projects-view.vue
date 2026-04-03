<script setup lang="ts">
import SignalText from '@/components/signal-text.vue'
</script>

<template>
  <div class="terminal-overlay">
    <router-link to="/" class="abort-btn mono-text">< 终止连接 (ABORT)</router-link>
    <div class="content-box mono-text">
       <h2 class="title">[ 异常频段录入 / SIGNALS ]</h2>
       <p class="subtitle">> Loading archives...</p>
       
       <div class="data-record">
         <h3>> Luminous</h3>
         <div class="tags"><span class="tag">Vue 3</span><span class="tag">Vite</span><span class="tag">Pinia</span><span class="tag">Nginx</span></div>
         <p>“一个探索纯粹前端应用如何独立运作的实验场。它不依赖传统后端，通过巧妙的数据流和部署设计完成自我循环。”</p>
         <p class="dim">[Status: Online] -> <a href="#">Initiate</a></p>
       </div>

       <div class="data-record">
         <h3>> Project Sigma</h3>
         <div class="tags"><span class="tag">React</span><span class="tag">TypeScript</span></div>
         <p>“曾经团队竞赛的缩影。它让我明白：既然期待会落空，那就干脆不期待。”</p>
         <p class="dim">[Status: Archived]</p>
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


