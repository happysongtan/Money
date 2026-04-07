<template>
  <MobileLayout>
    <section class="placeholder-page">
      <h1>HomePage.vue</h1>
      <p>가계부 앱 홈 화면입니다.</p>
      <RouterLink to="/account" class="go-account">가계부로 이동</RouterLink>
    </section>
  </MobileLayout>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import MobileLayout from '../layouts/MobileLayout.vue'
</script>
