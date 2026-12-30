<script setup lang="ts">
withDefaults(defineProps<{ message: string; type?: 'error' | 'success' }>(), { type: 'error' })

const styles = {
  error: 'bg-red-50 text-red-800',
  success: 'bg-emerald-50 text-emerald-800',
}
</script>

<template>
  <p
    v-if="message"
    :role="type === 'error' ? 'alert' : 'status'"
    class="rounded-xl p-3 font-semibold"
    :class="styles[type]"
  >
    {{ message }}
  </p>
</template>
