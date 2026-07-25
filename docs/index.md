---
layout: home

hero:
  name: "🌸 孙宇昂の安全笔记"
  text: "嘘，我在学习漏洞呢~"
  tagline: 🏴 CTF Writeups · 🔍 漏洞研究 · 🔬 代码审计 · 🛠️ 工具开发 · 🤖 AI+安全
  image:
    src: /logo.svg
    alt: logo
  actions:
    - theme: brand
      text: 📝 查看文章
      link: /posts/
    - theme: alt
      text: 👤 关于我
      link: /about

features:
  - icon: 🏴
    title: CTF Writeups
    details: RCTF、XCTF 等比赛题解，记录每一道题的攻克思路与技巧积累 ✨
    link: /posts/tags/ctf
  - icon: 🔍
    title: 漏洞研究
    details: OWASP Top 10 漏洞复现与深度分析，SQL注入、SSRF、反序列化等实战 💫
    link: /posts/tags/vuln
  - icon: 🔬
    title: 代码审计
    details: Java/PHP Web 应用手工审计实战，从源码到漏洞的完整链路分析 ⚡
    link: /posts/tags/code-audit
  - icon: 🛠️
    title: 工具开发
    details: 安全扫描器、自动化渗透平台开发经验分享，Python 异步编程与工具链 🔧
    link: /posts/tags/tools
  - icon: 🤖
    title: AI+安全
    details: LLM 辅助安全攻防、智能代码审计、AI Agent 在安全领域的应用探索 🧠
    link: /posts/tags/ai-security
  - icon: 📂
    title: 资源归档
    details: 常用 Payload、Fuzz 字典、检测规则库等安全资源整理与分享 📋
    link: /posts/
---

<!-- 🌸 樱花飘落 -->
<div class="sakura-container">
  <span class="sakura-petal">🌸</span>
  <span class="sakura-petal">🌸</span>
  <span class="sakura-petal">🌸</span>
  <span class="sakura-petal">🌸</span>
  <span class="sakura-petal">🌸</span>
  <span class="sakura-petal">🌸</span>
  <span class="sakura-petal">🌸</span>
  <span class="sakura-petal">🌸</span>
  <span class="sakura-petal">🌸</span>
  <span class="sakura-petal">🌸</span>
</div>

<style>
.VPHero .name {
  background: linear-gradient(135deg, #ff6b9d 0%, #e8457a 40%, #a855f7 70%, #6366f1 100%) !important;
}

.VPHero .image-bg {
  opacity: 0.5 !important;
}

/* 首页额外的粉色氛围光 */
.VPHome {
  position: relative;
}

.VPHome::before {
  content: '';
  position: fixed;
  top: -200px;
  right: -200px;
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(255, 126, 179, 0.10) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
}

.VPHome::after {
  content: '';
  position: fixed;
  bottom: -200px;
  left: -200px;
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(124, 58, 237, 0.08) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
}
</style>
