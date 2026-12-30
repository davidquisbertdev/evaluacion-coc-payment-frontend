<script setup lang="ts">
defineProps<{
  rows: { label: string; value: string }[]
  total: string
}>()
</script>

<template>
  <aside class="rounded-2xl bg-accent-soft p-6">
    <h2 class="text-xl font-bold">Resumen</h2>
    <dl class="mt-4">
      <div
        v-for="row in rows"
        :key="row.label"
        class="flex justify-between gap-4 border-b border-dashed border-teal-700/40 py-2.5"
      >
        <dt class="text-teal-900">{{ row.label }}</dt>
        <dd class="text-right font-semibold wrap-anywhere">{{ row.value }}</dd>
      </div>
    </dl>
    <div class="mt-5 flex items-baseline justify-between gap-3">
      <span class="font-semibold">Total</span>
      <span class="text-3xl font-bold">{{ total }}</span>
    </div>
  </aside>
</template>
