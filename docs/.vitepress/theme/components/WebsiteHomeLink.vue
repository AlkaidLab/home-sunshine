<script setup>
import { computed } from 'vue'
import { useData } from 'vitepress'

// 同源跳转：从文档返回当前域名下的官网首页，避免 .cn 访客被带到 .com。
const { lang } = useData()
const href = computed(() => (lang.value === 'en' ? '/en/' : '/'))
const label = computed(() => (lang.value === 'en' ? 'Website' : '返回官网'))
</script>

<template>
  <a target="_self" class="VPLink link VPNavBarMenuLink" :href="href">{{ label }}</a>
</template>

<style scoped>
.VPNavBarMenuLink {
  display: flex;
  align-items: center;
  padding: 0 12px;
  line-height: var(--vp-nav-height);
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-text-1);
  transition: color 0.25s;
}

.VPNavBarMenuLink:hover {
  color: var(--vp-c-brand-1);
}
</style>
