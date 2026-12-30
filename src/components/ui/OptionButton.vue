<script setup lang="ts">
defineProps<{ selected: boolean }>()
</script>

<template>
  <button
    type="button"
    class="min-h-12 rounded-xl border-2 px-2 font-bold"
    :class="selected ? 'border-brand bg-brand-soft' : 'border-line bg-white'"
    :aria-pressed="selected"
  >
    <slot />
  </button>
</template>
