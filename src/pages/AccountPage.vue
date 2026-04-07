<template>
  <MobileLayout>
    <section class="account-page">
      <AccountHeaderBar />
      <div class="log-area">
        <RouterView />
      </div>
      <AddLog />
      <BottomNav />
    </section>
  </MobileLayout>
</template>

<script setup>
import { RouterView } from 'vue-router'
import AccountHeaderBar from '../components/AccountHeaderBar.vue'
import AddLog from '../components/AddLog.vue'
import BottomNav from '../components/BottomNav.vue'
import MobileLayout from '../layouts/MobileLayout.vue'
</script>
