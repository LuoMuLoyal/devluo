<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="viewport">
    <div class="noise"></div>
    <div class="scanline"></div>
    <RouterView v-slot="{ Component }">
      <!-- 移除 mode="out-in" 获取极速交叠或并行的失真闪切换感 -->
      <transition name="signal-jump">
        <component :is="Component" />
      </transition>
    </RouterView>
  </div>
</template>

<style scoped>
.viewport {
  width: 100vw;
  height: 100vh;
  position: relative;
  background: radial-gradient(circle at 50% 50%, #FDFDFD 0%, #E6ECEB 100%);     
  overflow: hidden;
}

/* 拔模跳跃式的页面转场动画缩短至极快 0.15s，带来强烈的终端瞬切感 */
.signal-jump-enter-active,
.signal-jump-leave-active {
  transition: all 0.2s ease-out; /* 使用 ease-out 让消失和出现更平滑且克制 */
  position: absolute; /* 防止并行进出时容器被挤下来 */
  width: 100%;
  height: 100%;
}
.signal-jump-enter-from {
  opacity: 0;
  transform: scale(1.02) translateY(10px);
  filter: blur(4px); /* 去掉 contrast(150%) 这个会导致高光过曝（闪白）的滤镜 */
}
.signal-jump-leave-to {
  opacity: 0;
  transform: scale(0.98) translateY(-10px);
  filter: blur(4px); /* 去除 sepia 等改变颜色的过时滤镜拉扯 */
}

.noise {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: url('data:image/svg+xml,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="n"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23n)" opacity="0.04"/%3E%3C/svg%3E');
  pointer-events: none;
  z-index: 9998;
}

.scanline {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: rgba(96, 128, 128, 0.1);
  box-shadow: 0 0 20px rgba(96, 128, 128, 0.15);
  z-index: 9999;
  pointer-events: none;
  animation: scan 10s linear infinite;
}

@keyframes scan {
  0% { transform: translateY(-20px); }
  100% { transform: translateY(110vh); }
}
</style>
