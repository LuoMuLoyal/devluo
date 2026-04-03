<template>
  <div class="terminal-overlay">
    <router-link to="/" class="abort-btn mono-text">< 中断扫描 (RESTORE)</router-link>
    <div class="content-box mono-text">
       <h2 class="title">[ 运行协议 / PROTOCOLS ]</h2>
       <p class="subtitle">> Scanning logic layers.</p>
       
       <div class="protocol-grid">
         <div class="protocol-card">
           <h3 class="p-title">[ 01: 极简与不妥协 ]</h3>
           <p class="p-desc">不做传统的“作品集”或“博客”。不堆砌花哨，用技术本身表达思考。如果框架不能满足我的偏执，那就自己写。</p>
         </div>
         <div class="protocol-card">
           <h3 class="p-title">[ 02: 全栈闭环 ]</h3>
           <p class="p-desc">独立构建从 0 到 1 的能力。不仅是代码的堆砌，更是对系统架构全局的把控。</p>
         </div>
         <div class="protocol-card">
           <h3 class="p-title">[ 03: 信号站逻辑 ]</h3>
           <p class="p-desc">把自己作为原点，向外发射不可见的频段。不强求回音，只为证明自我存在。</p>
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


