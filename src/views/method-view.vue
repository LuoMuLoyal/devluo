<template>
  <div class="terminal-overlay">
    <router-link to="/" class="abort-btn mono-text">< 退出系统 (QUIT)</router-link>
    <div class="content-box mono-text">
       <h2 class="title">[ 边缘法则 / METHODOLOGY ]</h2>
       <p class="subtitle">> Loading survival protocols.</p>
       
       <div class="protocol-grid">
         <div class="protocol-card">
           <h3 class="p-title">[ 绝对掌控: 单人营地 ]</h3>
           <p class="p-desc">
             我曾做过一个把数据库导出成 js，内嵌到源码里的纯前端程序。<br/>
             为了不迁就任何人，为了我自己看着顺眼，我一手包揽了所有。<br/>
             “只要我不向他人展露期待，我的期待便不会落空。”<br/>
             这不是什么骄傲的技术力，这只是在不可预知的世界里，我为自己砌下的高墙。
           </p>
         </div>
         <div class="protocol-card">
           <h3 class="p-title">[ 沙之代码: 未完的重塑 ]</h3>
           <p class="p-desc">
             向导师发牢骚后，我听从建议转去学习了简单的 uniapp。<br/>
             可有些东西像心里的结，我必须用最原生的 Java/Kotlin 把它们写回来。<br/>
             我不容忍自己的追求卡在一半，并非因为我不能停止，而是当作品妥协于外界时，它便失去了我的印记。
           </p>
         </div>
         <div class="protocol-card">
           <h3 class="p-title">[ 卡在上线: 迈出营地的恐惧 ]</h3>
           <p class="p-desc">
             “你可以建造整个系统，但是放上域名的那一刻，它就不再属于你了。”<br/>
             我停滞在了 Nginx 和服务器面前，并非因为技术不够，而是因为上线意味着让这座孤岛真正面向世界。<br/>
             不过没关系，哪怕我躲藏在防火墙的背后，我也是一个在练习流浪的旅人。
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


