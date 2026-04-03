<script setup lang="ts">
import { computed } from 'vue'

// “流浪”主题相关节点
const nodes = [
  // 核心内圈节点
  { id: 'luminous', label: '实验场 (Luminous)', path: '/projects', x: 25, y: 32 },
  { id: 'timeline', label: '时间线', path: '/logs', x: 22, y: 65 },
  { id: 'evolution', label: '代码演变', path: '/method', x: 38, y: 78 },
  { id: 'manual', label: '流浪者的技术手册', path: '/method', x: 62, y: 78 },
  { id: 'capsule', label: '一年后的自己', path: '/logs', x: 74, y: 60 },
  { id: 'wanderers', label: '流浪者列表', path: '/projects', x: 75, y: 28 },
  { id: 'question', label: '你也在流浪吗？', path: '/contact', x: 45, y: 18 },
  
  // 参考 Q&A 扩展的外围/边缘节点
  { id: 'fortress', label: '技术堡垒', path: '/method', x: 12, y: 18 },
  { id: 'archive', label: '数字档案馆', path: '/projects', x: 88, y: 40 },
  { id: 'now', label: '此时此刻 (Now)', path: '/logs', x: 85, y: 80 },
  { id: 'signpost', label: '路标与脚印', path: '/logs', x: 16, y: 85 },
  { id: 'hide', label: '与自己迷藏', path: '/contact', x: 62, y: 10 },
  { id: 'os', label: '个人边界系统', path: '/method', x: 8, y: 48 }
]

// 节点之间的牵引连线 (构成星图/蛛网结构的边)
const edges = [
  // 基础内圈拓扑
  ['luminous', 'timeline'],
  ['timeline', 'evolution'],
  ['evolution', 'manual'],
  ['manual', 'capsule'],
  ['capsule', 'wanderers'],
  ['wanderers', 'question'],
  ['question', 'luminous'],
  ['luminous', 'wanderers'],
  ['timeline', 'question'],
  ['evolution', 'capsule'],

  // 外围节点与内圈的连接 (形成更密集的网)
  ['fortress', 'luminous'],
  ['fortress', 'question'],
  ['hide', 'question'],
  ['hide', 'wanderers'],
  ['archive', 'wanderers'],
  ['archive', 'capsule'],
  ['now', 'capsule'],
  ['now', 'manual'],
  ['signpost', 'evolution'],
  ['signpost', 'timeline'],
  ['os', 'timeline'],
  ['os', 'luminous'],
  
  // 外围节点之间的微弱连接
  ['fortress', 'os'],
  ['hide', 'fortress'],
  ['archive', 'now'],
  ['signpost', 'os']
]

// 解析连线的两端百分比坐标
const resolvedEdges = computed(() => {
  return edges.map(edge => {
    const n1 = nodes.find(n => n.id === edge[0])
    const n2 = nodes.find(n => n.id === edge[1])
    return {
      x1: n1?.x || 50, y1: n1?.y || 50,
      x2: n2?.x || 50, y2: n2?.y || 50
    }
  })
})

// 将指定的核心节点与中央的“自己 / 信号塔” (坐标: 50, 50) 连接
const centerEdges = computed(() => {
  return ['luminous', 'manual', 'capsule', 'question', 'timeline', 'evolution'].map(id => {
    const n = nodes.find(n => n.id === id)
    return {
      x1: 50, y1: 50,
      x2: n?.x || 50, y2: n?.y || 50
    }
  })
})
</script>

<template>
  <div class="home-container">
    <!-- 全屏 SVG 网络与波纹 -->
    <svg class="fullscreen-svg" xmlns="http://www.w3.org/2000/svg">
      <!-- 节点之间的连线 -->
      <g class="network-lines">
        <!-- 边缘网状连线 -->
        <line v-for="(edge, i) in resolvedEdges" :key="'edge-'+i"
              :x1="`${edge.x1}%`" :y1="`${edge.y1}%`"
              :x2="`${edge.x2}%`" :y2="`${edge.y2}%`"
              class="edge-line" />
        <!-- 指向中心的连线 -->
        <line v-for="(edge, i) in centerEdges" :key="'center-'+i"
              :x1="`${edge.x1}%`" :y1="`${edge.y1}%`"
              :x2="`${edge.x2}%`" :y2="`${edge.y2}%`"
              class="edge-line center-edge" />
      </g>

      <!-- 全局扩散的信号波纹 (以屏幕正中心为原点) -->
      <g class="global-ripples">
        <!-- 赋予基准大半径，并通过 CSS Transform 放缩至无穷极全屏 -->
        <circle cx="50%" cy="50%" r="500" class="ripple r-1" />
        <circle cx="50%" cy="50%" r="500" class="ripple r-2" />
        <circle cx="50%" cy="50%" r="500" class="ripple r-3" />
        <circle cx="50%" cy="50%" r="500" class="ripple r-4" />
      </g>
    </svg>

    <!-- 中央信号塔 (精准定位使得塔尖发光处严格对准 50% 50%的连线枢纽) -->
    <div class="tower-wrapper">
      <svg viewBox="-60 -50 120 400" width="120" height="400" class="tower-svg">
        <defs>
          <radialGradient id="signalGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="var(--color-signal)" stop-opacity="0.8"/>
            <stop offset="100%" stop-color="var(--color-signal)" stop-opacity="0"/>
          </radialGradient>
        </defs>
        
        <!-- 塔身向下延伸, x=0 为水平居中 -->
        <path d="M-40,350 L-10,40 L10,40 L40,350 Z" fill="var(--color-bg-secondary)" stroke="var(--color-border)" stroke-width="2"/>
        <line x1="-15" y1="100" x2="15" y2="100" stroke="var(--color-border)" stroke-width="2" />
        <line x1="-20" y1="200" x2="20" y2="200" stroke="var(--color-border)" stroke-width="2" />
        <line x1="-25" y1="300" x2="25" y2="300" stroke="var(--color-border)" stroke-width="2" />
        
        <!-- 塔尖天线, 从基座(y=40)一直指向辐射核心(y=0) -->
        <line x1="0" y1="40" x2="0" y2="0" stroke="var(--color-text-secondary)" stroke-width="4" />
        
        <!-- 发光信号源(中心极点) -->
        <circle cx="0" cy="0" r="6" fill="var(--color-signal)" class="light-pulse" />
        <circle cx="0" cy="0" r="30" fill="url(#signalGlow)" class="light-pulse glow" />
      </svg>
    </div>

    <!-- 顶部文案区 -->
    <div class="intro-context-top">
      <h1 class="main-title">DevLuo 的信号基站</h1>
      <p class="sub-title">在这片广袤的数字荒原中，我们建立连接</p>
    </div>

    <!-- 底部文案区 -->
    <div class="intro-context-bottom">
      <p class="ext-desc">沉淀代码、记录灵感<br/>无论去向何方，这里始终有一个发光点为你引路</p>
    </div>

    <!-- 可见节点按钮 (Vue-Router Linking) -->
    <RouterLink
      v-for="link in nodes"
      :key="link.id"
      :to="link.path"
      class="nav-node"
      :style="{ left: link.x + '%', top: link.y + '%' }"
    >
      <div class="node-circle"></div>
      <span class="label">{{ link.label }}</span>
    </RouterLink>
  </div>
</template>

<style scoped>
.home-container {
  width: 100vw;
  height: 100vh;
  position: relative;
  background-color: transparent;
  overflow: hidden;
}

/* 背景 SVG 撑满全图 */
.fullscreen-svg {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  pointer-events: none; /* 让事件穿透到下方的响应区域 */
  z-index: 1;
}

/* 节点之间的网络连线 */
.edge-line {
  stroke: var(--color-border);
  stroke-width: 1px;
  stroke-dasharray: 4 4;
  opacity: 0.5;
  transition: all 0.3s ease;
}

/* 与塔尖直接连接的中心主线 */
.center-edge {
  stroke: var(--color-signal);
  stroke-dasharray: none;
  opacity: 0.25;
}

/* 全局波纹散发 */
.global-ripples {
  transform-origin: 50% 50%;
}

.ripple {
  fill: none;
  stroke: var(--color-signal);
  transform-origin: 50% 50%;
  animation: expand-ripple 16s infinite linear;
  opacity: 0;
}

.r-1 { animation-delay: 0s; }
.r-2 { animation-delay: 4s; }
.r-3 { animation-delay: 8s; }
.r-4 { animation-delay: 12s; }

@keyframes expand-ripple {
  0% { transform: scale(0); opacity: 0.5; stroke-width: 2px; }
  100% { transform: scale(3.5); opacity: 0; stroke-width: 1px; }
}

/* 保证这个div居中对齐时，将(0,0)正好偏移至屏幕 50% 50% 位置处 */
.tower-wrapper {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-60px, -50px);
  pointer-events: none;
  z-index: 2;
}

.light-pulse {
  animation: pulse 1.5s infinite alternate;
}

@keyframes pulse {
  0% { opacity: 0.2; }
  100% { opacity: 1; }
}

/* 页面顶部文案区 */
.intro-context-top {
  position: absolute;
  top: 4%;
  left: 4%;
  right: 4%;
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  z-index: 5;
  color: var(--color-text-primary);
  pointer-events: none;
}

.intro-context-top .main-title {
  font-size: 2.2rem;
  font-weight: bold;
  letter-spacing: 2px;
  color: var(--color-text-primary);
  margin: 0;
  text-shadow: 0 0 10px rgba(255, 255, 255, 0.8);
}

.intro-context-top .sub-title {
  font-size: 1.1rem;
  color: var(--color-text-secondary);
  font-weight: 500;
  margin: 0;
}

/* 页面底部文案区 */
.intro-context-bottom {
  position: absolute;
  bottom: 4%;
  left: 50%;
  transform: translateX(-50%);
  text-align: center;
  z-index: 5;
  pointer-events: none;
}

.intro-context-bottom .ext-desc {
  font-size: 0.95rem;
  color: var(--color-accent);
  line-height: 1.8;
  width: auto;
  min-width: 300px;
  margin: 0 auto;
}

/* 交互节点 (悬浮) */
.nav-node {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  transform: translate(-50%, -50%);
  cursor: pointer;
  z-index: 10;
  transition: transform 0.3s, color 0.3s;
}

.nav-node:hover {
  transform: translate(-50%, -50%) scale(1.1);
}

.nav-node:hover .node-circle {
  background-color: var(--color-signal);
  box-shadow: 0 0 15px var(--color-signal);
  border-color: var(--color-signal);
}

.node-circle {
  width: 12px;
  height: 12px;
  background-color: var(--color-bg-primary);
  border: 3px solid var(--color-accent);
  border-radius: 50%;
  margin-bottom: 8px;
  transition: all 0.3s;
}

.label {
  color: var(--color-text-primary);
  font-family: var(--font-mono);
  font-size: 0.85rem;
  letter-spacing: 1px;
  background: var(--color-bg-primary);
  opacity: 0.85;
  padding: 4px 8px;
  border-radius: 4px;
  border: 1px solid var(--color-bg-secondary);
  pointer-events: auto; /* Allow hovering specifically on the text to trigger node scaling */
}
</style>