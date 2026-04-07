<template>
  <nav class="bottom-nav">
    <RouterLink to="/account" class="bottom-item">가계부</RouterLink>
    <RouterLink to="/stats" class="bottom-item">통계</RouterLink>
    <span class="bottom-item">자산</span>
    <RouterLink to="/settings" class="bottom-item">더보기</RouterLink>
  </nav>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>
