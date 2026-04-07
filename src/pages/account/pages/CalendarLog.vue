<template>
  <article class="panel calendar-grid">
    <div v-for="d in 35" :key="d" :class="['day-cell', d === 8 && 'selected']">
      <small>{{ d <= 30 ? d : d - 30 }}</small>
    </div>
  </article>
</template>
