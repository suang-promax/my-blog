---
title: 文章列表
---

<script setup>
import { data as posts } from './posts.data.mts'
</script>

# 📝 文章列表

<div v-for="post in posts" :key="post.url" class="post-card">
  <div class="post-header">
    <a :href="post.url">{{ post.title }}</a>
    <span class="post-date">{{ post.date }}</span>
  </div>
  <div class="post-meta">
    <span v-for="tag in post.tags" :key="tag" class="tag">{{ tag }}</span>
  </div>
  <p class="post-excerpt">{{ post.excerpt }}</p>
</div>

<style>
.post-card {
  border-left: 3px solid var(--vp-c-brand);
  padding: 12px 20px;
  margin: 16px 0;
  background: var(--vp-c-bg-soft);
  border-radius: 0 8px 8px 0;
  transition: border-color 0.3s;
}
.post-card:hover {
  border-color: var(--vp-c-brand-light);
}
.post-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.post-header a {
  font-size: 1.1em;
  font-weight: 600;
}
.post-date {
  font-size: 0.85em;
  color: var(--vp-c-text-2);
}
.post-meta {
  margin: 6px 0;
}
.tag {
  display: inline-block;
  background: var(--vp-c-brand-dimm);
  color: var(--vp-c-brand);
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 0.8em;
  margin-right: 6px;
}
.post-excerpt {
  color: var(--vp-c-text-2);
  font-size: 0.9em;
  margin-top: 4px;
}
</style>
