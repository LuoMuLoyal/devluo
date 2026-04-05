<template>
  <div class="terminal-overlay">
    <router-link to="/" class="abort-btn mono-text">< 断开感应 (DISCONNECT)</router-link>
    <div class="content-box mono-text">
       <h2 class="title">[ 频率共鸣 / RESONANCE ]</h2>
       <p class="subtitle">> Scanning for distant echoes...</p>
       
       <div class="contact-card">
         <p class="desc poetic-desc">
            “风雨里一个人影迎我而来。<br/>
            渴望是你，害怕是你；走进后得知不是你，<br/>
            失望不是你，又庆幸不是你。”<br/><br/>
            其实我心里一直有一个伴随着我的假想敌。我不由自主地看着舍友翻开书页的声音，我试图窥探屏幕背后那一双双努力的手。我并不是厌恶他们，我只是害怕被时间抛弃。<br/>
            如果没有这些人影，那个支撑着我无休止前行的引擎，又会跑到哪里去呢？
         </p>
         
         <div class="status-terminal">
           <p class="blink">> 灵魂拷问: <br/>你，现在是在勇敢地流浪，还是在小心翼翼地躲藏？</p>
           <div class="leave-mark mt-4">
             <span class="label">向我发射你的回声:</span>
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


