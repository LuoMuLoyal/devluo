<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'

type NodeId =
  | 'luminous'
  | 'timeline'
  | 'evolution'
  | 'manual'
  | 'capsule'
  | 'wanderers'
  | 'question'
  | 'fortress'
  | 'archive'
  | 'now'
  | 'signpost'
  | 'hide'
  | 'os'

type NodeLink = {
  id: NodeId
  label: string
  path: string
  x: number
  y: number
}

type AnimatedNode = NodeLink & {
  baseX: number
  baseY: number
  localTime: number
  phaseX: number
  phaseY: number
  speedX: number
  speedY: number
}

const createSeededRandom = (initialSeed: number) => {
  let seed = initialSeed >>> 0

  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 4294967296
  }
}

const hoveredNodeId = ref<string | null>(null)

// “流浪”主题相关节点
const initialNodes: NodeLink[] = [
  // 核心内圈节点
  { id: 'luminous', label: '实验场 (Luminous)', path: '/projects?node=luminous', x: 25, y: 32 },
  { id: 'timeline', label: '隐形的阶梯', path: '/logs?node=timeline', x: 22, y: 65 },
  { id: 'evolution', label: '未完的重铸', path: '/projects?node=evolution', x: 38, y: 78 },
  { id: 'manual', label: '风雨人影', path: '/contact?node=manual', x: 62, y: 78 },
  { id: 'capsule', label: '对抗熵增', path: '/logs?node=capsule', x: 74, y: 60 },
  { id: 'wanderers', label: '无根之木', path: '/logs?node=wanderers', x: 75, y: 28 },
  { id: 'question', label: '与自己迷藏', path: '/contact?node=question', x: 45, y: 18 },
  
  // 参考 Q&A 扩展的外围/边缘节点
  { id: 'fortress', label: '单人营地', path: '/method?node=fortress', x: 12, y: 18 },
  { id: 'archive', label: '数字档案', path: '/projects?node=archive', x: 88, y: 40 },
  { id: 'now', label: '时间空洞', path: '/logs?node=now', x: 85, y: 80 },
  { id: 'signpost', label: '无法回头的路标', path: '/logs?node=signpost', x: 16, y: 85 },
  { id: 'hide', label: '假想敌', path: '/contact?node=hide', x: 62, y: 10 },
  { id: 'os', label: '绝对掌控', path: '/method?node=os', x: 8, y: 48 }
]

const nodeRandom = createSeededRandom(25080)

// 赋予每个节点独立的漫游运动参数 (转化为响应式对象)
const nodes = ref<AnimatedNode[]>(initialNodes.map(n => ({
  ...n,
  baseX: n.x,
  baseY: n.y,
  localTime: 0, // 每个节点独立的内部时钟，避免暂停跳跃
  phaseX: nodeRandom() * Math.PI * 2, // 用固定随机种子避免 SSR hydration 偏差
  phaseY: nodeRandom() * Math.PI * 2,
  speedX: nodeRandom() * 0.4 + 0.2,
  speedY: nodeRandom() * 0.4 + 0.2
})))

// 利用 JS 动画帧连续更新节点的坐标
let rafId = 0
let lastTime = 0

const animateNodes = () => {
  const now = performance.now()
  const dt = (now - lastTime) * 0.001 // 每帧的时间增量 (秒)
  lastTime = now
  
  nodes.value.forEach(n => {
    // 鼠标悬停时节点“定住被捕捉”，暂停时间积累，防止取消悬停时瞬移跳跃
    if (hoveredNodeId.value === n.id) return

    n.localTime += dt
    // 基于三角函数在基准坐标周围随机平滑游动 (漂移范围限定在 1.5 到 2.2 之间)
    n.x = n.baseX + Math.sin(n.localTime * n.speedX + n.phaseX) * 1.5
    n.y = n.baseY + Math.cos(n.localTime * n.speedY + n.phaseY) * 2.2
  })
  // 进入无限渲染循环
  rafId = requestAnimationFrame(animateNodes)
}

onMounted(() => {
  lastTime = performance.now()
  rafId = requestAnimationFrame(animateNodes)
})

onUnmounted(() => {
  if (rafId) {
    cancelAnimationFrame(rafId)
  }
})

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
    const n1 = nodes.value.find(n => n.id === edge[0])
    const n2 = nodes.value.find(n => n.id === edge[1])
    return {
      x1: n1?.x || 50, y1: n1?.y || 50,
      x2: n2?.x || 50, y2: n2?.y || 50
    }
  })
})

// 将指定的核心节点与中央的“自己 / 信号塔” (坐标: 50, 50) 连接
const centerEdges = computed(() => {
  return ['luminous', 'manual', 'capsule', 'question', 'timeline', 'evolution'].map(id => {
    const n = nodes.value.find(n => n.id === id)
    return {
      id: id,
      x1: 50, y1: 50,
      x2: n?.x || 50, y2: n?.y || 50
    }
  })
})

// 将“未知极限”的小灯塔与“自己 / 信号塔”相连
const beaconEdge = {
  x1: 50, y1: 50,
  x2: 88, y2: 18 // 推得更远一些，同时避开正右上角的文字区域
}
const particleRandom = createSeededRandom(20260523)

// 生成星尘粒子坐标 (固定随机种子，避免 SSR hydration 偏差)
const particles = Array.from({ length: 50 }, (_, i) => ({
  id: i,
  x: particleRandom() * 100,
  y: particleRandom() * 100,
  r: particleRandom() * 2 + 0.5,
  duration: particleRandom() * 15 + 10,
  delay: particleRandom() * -20
}))
</script>

<template>
  <div class="home-container">
    <!-- 全屏 SVG 网络与波纹 -->
    <svg class="fullscreen-svg" xmlns="http://www.w3.org/2000/svg">
      <!-- 深空漂浮粒子 -->
      <g class="particles">
        <circle v-for="p in particles" :key="'p-' + p.id"
                :cx="`${p.x}%`" :cy="`${p.y}%`" :r="p.r"
                class="drift-particle"
                :style="{
                  animationDuration: p.duration + 's',
                  animationDelay: p.delay + 's'
                }" />
      </g>
      
      <!-- 节点之间的连线 -->
      <g class="network-lines">
        <!-- 边缘网状连线 -->
        <line v-for="(edge, i) in resolvedEdges" :key="'edge-'+i"
              :x1="`${edge.x1}%`" :y1="`${edge.y1}%`"
              :x2="`${edge.x2}%`" :y2="`${edge.y2}%`"
              class="edge-line" />
        <!-- 指向中心的连线 -->
        <g v-for="(edge, i) in centerEdges" :key="'center-'+i">
          <!-- 底层的高光连线，平时隐藏，hover时显示并变粗 -->
          <line :x1="`${edge.x1}%`" :y1="`${edge.y1}%`"
                :x2="`${edge.x2}%`" :y2="`${edge.y2}%`"
                class="hover-glow-line"
                :class="{ 'is-active': hoveredNodeId === edge.id }" />
          <!-- 原本的连线 -->
          <line :x1="`${edge.x1}%`" :y1="`${edge.y1}%`"
                :x2="`${edge.x2}%`" :y2="`${edge.y2}%`"
                class="edge-line center-edge"
                :class="{ 'edge-dimmed': hoveredNodeId && hoveredNodeId !== edge.id }" />
        </g>
        <!-- 指向未知远方的牵引线 -->
        <line :x1="`${beaconEdge.x1}%`" :y1="`${beaconEdge.y1}%`" 
              :x2="`${beaconEdge.x2}%`" :y2="`${beaconEdge.y2}%`" 
              class="edge-line beacon-edge" />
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

    <!-- 远方的小灯塔 (隐喻未知极限的追求) -->
    <div class="distant-beacon-wrapper" :style="{ left: beaconEdge.x2 + '%', top: beaconEdge.y2 + '%' }">
      <svg viewBox="0 0 100 100" width="60" height="60" class="distant-beacon-svg">
        <defs>
          <radialGradient id="beaconGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="var(--color-signal)" stop-opacity="1"/>
            <stop offset="30%" stop-color="var(--color-signal)" stop-opacity="0.8"/>
            <stop offset="100%" stop-color="var(--color-signal)" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <!-- 塔身从中心 50,50 向下延伸, 确保 SVG 中心就是灯塔尖 -->
        <path d="M35,100 L48,50 L52,50 L65,100 Z" fill="var(--color-bg-secondary)" stroke="var(--color-border)" stroke-width="1"/>
        <circle cx="50" cy="50" r="4" fill="var(--color-signal)" class="beacon-core" />
        <circle cx="50" cy="50" r="30" fill="url(#beaconGlow)" class="beacon-pulse glow" />
      </svg>
      <div class="beacon-label mono-text">极限 / THE LIMIT</div>
    </div>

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
      <div class="intro-panel">
        <span class="intro-kicker mono-text">PERSONAL SIGNAL STATION</span>
        <h1 class="main-title">DevLuo 的信号基站</h1>
      </div>
      <p class="sub-title">记录项目、方法与思考，在持续迭代中建立稳定连接</p>
    </div>

    <!-- 底部文案区 -->
    <div class="intro-context-bottom">
      <div class="bottom-panel">
        <span class="bottom-kicker mono-text">CURRENT TRANSMISSION</span>
        <p class="ext-desc">沉淀代码、整理路径、保存仍在发生的思考<br/>无论去向何方，这里始终保留一处可回望的坐标</p>
      </div>
    </div>

    <div class="icp-footer">
      <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">
        津ICP备2026003615号
      </a>
      <span aria-hidden="true"> | </span>
      <a
        href="https://beian.mps.gov.cn/#/query/webSearch?code=12011602300919"
        target="_blank"
        rel="noreferrer"
      >
        <img src="https://beian.mps.gov.cn/web/assets/logo01.6189a29f.png" alt="" width="16" height="16" />
        津公网安备12011602300919号
      </a>
    </div>

    <!-- 可见节点按钮 (Vue-Router Linking) -->
    <NuxtLink
      v-for="link in nodes"
      :key="link.id"
      :to="link.path"
      class="nav-node"
      :style="{ left: link.x + '%', top: link.y + '%' }"
      @mouseenter="hoveredNodeId = link.id"
      @mouseleave="hoveredNodeId = null"
    >
      <div class="node-circle" :class="{ 'focused': hoveredNodeId === link.id }"></div>
      <div class="node-halo" v-if="hoveredNodeId === link.id"></div>
      <span class="label">{{ link.label }}</span>
    </NuxtLink>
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

/* 指向未知灯塔的虚线主干 */
.beacon-edge {
  stroke: var(--color-signal);
  stroke-width: 1px;
  stroke-dasharray: 8 12;
  opacity: 0.15;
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

/* 远方灯塔样式 */
.distant-beacon-wrapper {
  position: absolute;
  /* top、left 直接由内联样式基于 beaconEdge 动态设定，确保完美对齐线条 */
  transform: translate(-50%, -50%);
  pointer-events: none;
  z-index: 1;
  opacity: 0.3; /* 变微弱的光,体现遥远感 */
  transition: opacity 2s ease;
}

.distant-beacon-svg {
  position: absolute;
  top: 0;
  left: 0;
  transform: translate(-50%, -50%); 
  /* 让 SVG 的中心 (也就是灯塔顶部的球) 刚好卡在 wrapper 原点 */
  overflow: visible;
}

.beacon-pulse {
  animation: fast-pulse 3s infinite alternate;
  transform-origin: 50% 50%;
}

.beacon-core {
  animation: core-pulse 2s infinite alternate;
}

.beacon-label {
  position: absolute;
  top: 30px;
  left: 0;
  transform: translateX(-50%);
  font-size: 0.7rem;
  color: var(--color-text-secondary);
  letter-spacing: 2px;
  white-space: nowrap;
  opacity: 0.7; /* 标签也淡一点 */
}

@keyframes fast-pulse {
  0% { opacity: 0.1; transform: scale(0.6); }
  100% { opacity: 0.5; transform: scale(1.1); }
}

@keyframes core-pulse {
  0% { opacity: 0.3; }
  100% { opacity: 0.8; }
}

/* 页面顶部文案区 */
.intro-context-top {
  position: absolute;
  top: 4%;
  left: 4%;
  right: 4%;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 2rem;
  z-index: 5;
  color: var(--color-text-primary);
  pointer-events: none;
}

.intro-panel,
.bottom-panel {
  position: relative;
  max-width: 42rem;
}

.intro-kicker,
.bottom-kicker {
  display: inline-flex;
  align-items: center;
  min-height: 1.9rem;
  padding: 0.25rem 0.7rem;
  border-radius: 999px;
  border: 1px solid rgba(155, 173, 173, 0.28);
  background: rgba(255, 255, 255, 0.42);
  color: var(--color-text-secondary);
  font-size: 0.68rem;
  letter-spacing: 0.16em;
}

.intro-context-top .main-title {
  font-size: clamp(2.3rem, 4.8vw, 3.35rem);
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--color-text-primary);
  margin: 0.9rem 0 0;
  text-shadow: 0 0 8px rgba(255, 255, 255, 0.55);
  line-height: 1.08;
}

.intro-context-top .sub-title {
  max-width: 27rem;
  padding-top: 0.35rem;
  font-size: 1rem;
  color: var(--color-text-secondary);
  font-weight: 500;
  margin: 0;
  line-height: 1.8;
  letter-spacing: 0.02em;
  text-align: right;
  text-shadow: 0 0 8px rgba(255, 255, 255, 0.32);
}

/* 页面底部文案区 */
.intro-context-bottom {
  position: absolute;
  right: 4%;
  bottom: 4%;
  width: auto;
  z-index: 5;
  pointer-events: none;
}

.intro-context-bottom .ext-desc {
  font-size: 0.96rem;
  color: var(--color-accent);
  line-height: 1.9;
  width: auto;
  min-width: 320px;
  margin: 0.9rem 0 0;
  text-shadow: 0 0 8px rgba(255, 255, 255, 0.35);
  text-align: right;
}

.icp-footer {
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 6;
  font-size: 12px;
  color: #666;
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  white-space: nowrap;
}

.icp-footer a {
  display: inline-flex;
  align-items: center;
  gap: 0.28rem;
  color: #666;
  text-decoration: none;
}

.icp-footer img {
  width: 0.95rem;
  height: 0.95rem;
  flex: none;
}

.icp-footer a:hover {
  text-decoration: underline;
}

/* 交互节点 (悬浮) */
.nav-node {
  position: absolute;
  cursor: pointer;
  z-index: 10;
  /* 强制禁用容器本身的CSS过渡(防止全局a标签的过渡被继承)，否则帧动画(left/top)会被CSS插值弄出拖尾和错位脱节跳跃 */
  transition: none !important;
}

.node-circle {
  position: absolute;
  top: 0; left: 0;
  /* 使圆点中心完美对齐给定的 x,y 坐标 */
  transform: translate(-50%, -50%);
  width: 16px;
  height: 16px;
  background-color: var(--color-bg-primary);
  border: 2px solid var(--color-accent);
  border-radius: 50%;
  /* 不要写all，否则页面初始化进入/挂载时位置会被CSS补间干扰造成飞入错位现象 */
  transition: background-color 0.2s, box-shadow 0.2s, border-color 0.2s, transform 0.2s;
  box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.18);
}

/* 改为一个更具科技感的新颜色(青蓝色)进行悬停, 免去原先的红色重复 */
.nav-node:hover .node-circle, .node-circle.focused {
  background-color: #00ADB5;
  box-shadow: 0 0 24px rgba(0, 173, 181, 0.72), 0 0 0 6px rgba(255, 255, 255, 0.2);
  border-color: #00ADB5;
  transform: translate(-50%, -50%) scale(1.3);
}

.node-halo {
  position: absolute;
  top: 0; left: 0;
  transform: translate(-50%, -50%);
  width: 60px;
  height: 60px;
  border-radius: 50%;
  pointer-events: none;
  background: radial-gradient(circle, rgba(0, 173, 181, 0.8) 0%, transparent 70%);
  opacity: 0;
  animation: halo-fade 1.5s infinite alternate;
  z-index: -1;
}

@keyframes halo-fade {
  0% { opacity: 0.15; transform: translate(-50%, -50%) scale(0.7); }
  100% { opacity: 0.5; transform: translate(-50%, -50%) scale(1.4); }
}

.nav-node .label {
  position: absolute;
  top: 20px; /* 将文字显示在圆点下方 */
  left: 0;
  transform: translateX(-50%);
  white-space: nowrap;
  font-size: 0.82rem;
  color: var(--color-text-secondary);
  transition: color 0.3s, text-shadow 0.3s, transform 0.3s, border-color 0.3s, background 0.3s;
}

.nav-node:hover .label {
  color: #00ADB5;
  text-shadow: 0 0 8px rgba(0, 173, 181, 0.6);
  transform: translateX(-50%) translateY(1px) scale(1.04);
}

.hover-glow-line {
  stroke: #00ADB5; /* 连线的信号流也使用青蓝色 */
  stroke-width: 4px;
  stroke-dasharray: 10 15;
  opacity: 0;
  transition: opacity 0.5s ease, stroke-width 0.5s ease;
  pointer-events: none;
}
.hover-glow-line.is-active {
  opacity: 0.8;
  stroke-width: 2px;
  animation: stroke-flow 1.5s linear infinite;
  filter: drop-shadow(0 0 5px rgba(0, 173, 181, 0.7));
}

/* === 粒子系统样式 === */
.particles {
  pointer-events: none;
}
.drift-particle {
  fill: var(--color-border);
  opacity: 0;
  animation: drift infinite linear, twinkle infinite alternate;
}
@keyframes drift {
  0% { transform: translateY(0); }
  100% { transform: translateY(-20vh) translateX(10vw); }
}
@keyframes twinkle {
  0% { opacity: 0; }
  50% { opacity: 0.3; }
  100% { opacity: 0; }
}

.label {
  color: var(--color-text-primary);
  font-family: var(--font-mono);
  font-size: 0.8rem;
  letter-spacing: 0.08em;
  background: rgba(255, 255, 255, 0.74);
  opacity: 0.92;
  padding: 0.35rem 0.65rem;
  border-radius: 999px;
  border: 1px solid rgba(155, 173, 173, 0.22);
  box-shadow: 0 10px 18px rgba(31, 41, 41, 0.05);
  pointer-events: auto; /* Allow hovering specifically on the text to trigger node scaling */
}

@media (max-width: 980px) {
  .intro-context-top {
    flex-direction: column;
    align-items: flex-start;
    top: 3%;
    left: 1rem;
    right: 1rem;
    gap: 0.9rem;
  }

  .intro-context-top .sub-title {
    max-width: 32rem;
    padding-top: 0;
    text-align: left;
    font-size: 0.95rem;
  }

  .intro-context-bottom {
    right: 1rem;
    bottom: 5.2rem;
  }

  .bottom-panel {
    max-width: min(26rem, calc(100vw - 2rem));
    margin-left: auto;
  }

  .icp-footer {
    bottom: 14px;
    max-width: calc(100vw - 1.5rem);
    flex-wrap: wrap;
    justify-content: center;
    text-align: center;
  }

  .nav-node .label {
    font-size: 0.76rem;
  }
}

@media (max-width: 640px) {
  .intro-context-top .main-title {
    font-size: clamp(1.8rem, 9vw, 2.4rem);
    letter-spacing: 0.02em;
  }

  .intro-context-top .sub-title,
  .intro-context-bottom .ext-desc {
    font-size: 0.88rem;
    line-height: 1.75;
  }

  .intro-context-bottom .ext-desc {
    min-width: 0;
  }

  .beacon-label {
    top: 26px;
    font-size: 0.62rem;
    letter-spacing: 0.14em;
  }

  .label {
    padding: 0.28rem 0.56rem;
  }
}
</style>
