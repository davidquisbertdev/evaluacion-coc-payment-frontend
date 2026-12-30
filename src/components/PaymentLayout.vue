<script setup lang="ts">
import AppCard from './ui/AppCard.vue'

defineProps<{ title: string; description: string }>()
</script>

<template>
  <h1 class="text-3xl font-bold sm:text-4xl">{{ title }}</h1>
  <p class="mt-2 text-muted">{{ description }}</p>

  <div class="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_340px]">
    <AppCard>
      <slot />
    </AppCard>
    <slot name="summary" />
  </div>
</template>
