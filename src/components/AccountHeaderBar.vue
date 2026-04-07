<template>
  <header class="top-header">
    <div class="month-row">
      <button class="icon-btn">‹</button>
      <strong>2026년 4월</strong>
      <button class="icon-btn">›</button>
      <span class="spacer" />
      <button class="icon-btn">✉</button>
      <button class="icon-btn">☆</button>
      <button class="icon-btn">⌕</button>
      <button class="icon-btn">☰</button>
    </div>

    <nav class="sub-tab-row">
      <RouterLink to="/account/daily" class="sub-tab">일일</RouterLink>
      <RouterLink to="/account/calendar" class="sub-tab">달력</RouterLink>
      <RouterLink to="/account/monthly" class="sub-tab">월별</RouterLink>
      <RouterLink to="/account/summary" class="sub-tab">결산</RouterLink>
      <span class="sub-tab muted">메모</span>
    </nav>

    <div class="totals-row">
      <div>
        <small>수입</small>
        <p class="income">0</p>
      </div>
      <div>
        <small>지출</small>
        <p class="expense">15,400</p>
      </div>
      <div>
        <small>합계</small>
        <p>-15,400</p>
      </div>
    </div>
  </header>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>
