<template>
  <div class="terminal-overlay">
    <router-link to="/" class="abort-btn mono-text">< 停止发射 (TERMINATE)</router-link>
    <div class="content-box mono-text">
       <h2 class="title">[ 建立通讯 / UPLINK ]</h2>
       <p class="subtitle">> Awaiting manual sync.</p>
       
       <div class="contact-card">
         <p class="desc">> 留下你在流浪途中的印记。</p>
         <div class="info-line">
           <span class="label">EMAIL:</span>
           <span class="value">coder@example.com</span>
         </div>
         <div class="info-line">
           <span class="label">GITHUB:</span>
           <span class="value"><a href="#">github.com/devluo</a></span>
         </div>
         
         <div class="status-terminal">
           <p class="blink">> 终端状态: 待命 (Standing By)</p>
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

.info-line {
  display: flex;
  margin-bottom: 1.5rem;
  font-size: 1rem;
}

.label {
  color: var(--color-text-secondary);
  width: 120px;
  display: inline-block;
}

.info-line a {
  color: var(--color-text-primary);
  border-bottom: 1px solid var(--color-border);
}
.info-line a:hover {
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


