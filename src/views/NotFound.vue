<template>
  <n-result status="404" title="页面未找到" description="抱歉，您访问的页面不存在">
    <template #footer>
      <n-button type="primary" @click="$router.push('/')">返回首页</n-button>
    </template>
  </n-result>
</template>

<script setup>
// 404 页面
</script>
