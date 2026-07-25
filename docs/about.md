---
title: 关于我
---

<div class="about-container">

<div class="about-header">

# 🌸 关于我 · 孫宇昂

<span class="about-subtitle">「嘘——正在学习中... ✨」</span>

</div>

<div class="about-grid">

<div class="about-card">

## 🎓 基本信息

|        |                              |
|--------|------------------------------|
| 学校   | 江南大学 · 物联网工程        |
| 年级   | 2023-2027                    |
| 方向   | Web 安全 · 渗透测试 · 代码审计 · AI+安全 |
| 邮箱   | [3038865843@qq.com](mailto:3038865843@qq.com) |

</div>

<div class="about-card">

## 🏆 荣誉奖项

- 🥉 中国大学生服务外包创新创业大赛 **三等奖**
- 🥉 全国大学生信息安全与对抗技术竞赛 **全国三等奖**
- 🏅 第九届 XCTF RCTF **第12名**

</div>

<div class="about-card">

## 💼 经历

| 时间 | 公司/组织 | 岗位 |
|------|-----------|------|
| 2025.07-2025.10 | 北京三六零数智科技 | 分析工程师 |
| 2025.10-2026.01 | 江南大学信息化管理处 | 渗透工程师 |

</div>

<div class="about-card">

## 🛠️ 技能栈

| 类别 | 具体 |
|------|------|
| 安全工具 | nmap · Burpsuite · Wireshark · yakit · fscan |
| Web 安全 | OWASP Top 10 · SQLi · XSS · SSRF · 反序列化 |
| 编程 | Python（主力）· PHP · Java |
| 框架 | Flask · asyncio · Vue3 |
| 运维 | Linux · MySQL · Docker |
| 审计 | Java/PHP 手工代码审计 |

</div>

</div>

<div class="about-footer">

## 📝 关于本站

> ここは、私のセキュリティの旅の記録です。

这里记录我在安全领域的探索与积累：

🌸 CTF 比赛题解与复盘 · 🔍 漏洞挖掘与复现笔记 · 🔬 代码审计实战 · 🛠️ 工具开发心得 · 🤖 AI+安全思考

---

*"The quieter you become, the more you are able to hear."* 🌙

</div>

</div>

<style>
.about-header {
  text-align: center;
  margin-bottom: 32px;
}

.about-subtitle {
  display: block;
  font-size: 1.1rem;
  color: var(--vp-c-text-2);
  margin-top: -8px;
}

.about-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 20px;
  margin-bottom: 32px;
}

.about-card {
  background: var(--card-bg, rgba(255,255,255,0.72));
  border: 1px solid var(--card-border, rgba(232,69,122,0.18));
  border-radius: 16px;
  padding: 20px 24px;
  box-shadow: var(--card-shadow, 0 4px 24px rgba(232,69,122,0.1));
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.about-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
  background: linear-gradient(90deg, #e8457a, #f8a4c8, #7c3aed);
  opacity: 0;
  transition: opacity 0.3s;
}

.about-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--card-hover-shadow, 0 8px 36px rgba(232,69,122,0.18));
}

.about-card:hover::before { opacity: 1; }

.about-card h2::before { content: '' !important; }

.about-footer {
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 16px;
  padding: 24px 28px;
  box-shadow: var(--card-shadow);
}

.about-footer h2::before { content: '' !important; }
</style>
