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
           <span class="t-date">03 >> 隐形的阶梯</span>
           <p class="t-content">
            成图大赛的题目，似乎和从前一样“难出天际”。但这一次，我没有退缩。<br/>
            因为社团考核时留下的一点PCB前置知识，成了我在黑暗中的脚手架。<br/>
            我忽然明白，“适合自己”的道路，往往是从已有的认知边界上生长出来的。这不是幼稚的硬闯，而是有准备的向上攀登。
           </p>
         </div>

         <div class="t-item">
           <span class="t-date">02 >> 无根之木</span>
           <p class="t-content">
             大唐杯的弃赛，曾让我怀疑自己。<br/>
             面对一道道死记硬背的题目，我体会到了悬空的痛苦。那是没有根基的追求，是越努力越失重的荒芜。<br/>
             原来，盲目地向往极限，不仅无法落地，还会让人在虚无中被瓦解。那120块钱，买到了对现实的清醒。
           </p>
         </div>

         <div class="t-item">
           <span class="t-date">01 >> 对抗熵增</span>
           <p class="t-content">
             “除了不想摆烂，没有什么真正的目的。”<br/>
             我看着周围陷入游戏的人，心中升起一阵恐惧。我开始用 C语言、Linux、哪怕毫无用处的技能来填补空白的日子。<br/>
             那时候我还不懂，这疯狂的行动并不是因为我有多么热爱，而是我必须用代码来覆盖心底的焦虑，建立一座属于我的防洪堤。
           </p>
         </div>

         <div class="t-item">
           <span class="t-date">00 >> 沉睡的底色</span>
           <p class="t-content">
             一切可能要追溯到那段连怀疑都失去力气的时期。<br/>
             “这也不过在经历一个同样的阶段，总会过去的。”这句话刻进了骨髓。<br/>
             遇到想哭的晚上，或许只需要喝醉睡一觉。第二天清晨，什么都会重启，但我从未真正治愈那段记忆。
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


