<template>
  <article class="panel">
    <div class="month-summary" v-for="week in weeks" :key="week.name">
      <p>{{ week.name }}</p>
      <span class="income">{{ week.income }}</span>
      <span class="expense">{{ week.expense }}</span>
    </div>
  </article>
</template>

<script setup>
const weeks = [
  { name: '04.26 ~ 05.02', income: '0원', expense: '0원' },
  { name: '04.19 ~ 04.25', income: '0원', expense: '0원' },
  { name: '04.12 ~ 04.18', income: '0원', expense: '0원' },
  { name: '04.05 ~ 04.11', income: '0원', expense: '15,400원' }
]
</script>
