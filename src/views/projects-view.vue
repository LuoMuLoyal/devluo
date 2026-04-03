<script setup lang="ts">
import SignalText from '@/components/signal-text.vue'
</script>

<template>
  <div class="terminal-overlay">
    <router-link to="/" class="abort-btn mono-text">< 终止连接 (ABORT)</router-link>
    <div class="content-box mono-text">
       <h2 class="title">[ 实验场残卷 / ARCHIVES ]</h2>
       <p class="subtitle">> Loading luminous and other signals...</p>
       
       <div class="data-record">
         <h3>> Luminous (光之实验场)</h3>
         <div class="tags"><span class="tag">Java</span><span class="tag">Kotlin</span><span class="tag">独立全栈</span></div>
         <p>这是我抵御虚无的终极避难所。曾经为了速度，我向外界妥协，借助 Uniapp 匆匆敷衍。<br/>
         但那不是我。现在，我要用最原生的语言，一行一行地将它“重铸”。<br/>这无关别人，只为在迷茫时有一个可以亲手掌控的光源。</p>
         <p class="dim">[Status: Online] -> <a href="https://your-luminous-link.com" target="_blank" class="launch-btn">发射链接 / LAUNCH</a></p>
       </div>

       <div class="data-record">
         <h3>> 数字档案盒</h3>
         <div class="tags"><span class="tag">Vue 3</span><span class="tag">无休止的追求</span></div>
         <p>我不打算在这个页面上放满所谓的“竞赛简历”或是虚伪的团队协作背书。<br/>
         这里只存放一些零碎的代码碎片。它们曾是我与自己捉迷藏时落下的诱饵。</p>
         <p class="dim">[Status: Fragmented / 仅限记忆漫游]</p>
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

.launch-btn {
  color: var(--color-signal);
  text-decoration: none;
  font-weight: bold;
  border-bottom: 1px dotted var(--color-signal);
  transition: all 0.3s;
}

.launch-btn:hover {
  text-shadow: 0 0 10px rgba(212, 140, 132, 0.5);
  color: var(--color-signal);
}
</style>


