<script setup lang="ts">
defineProps<{ message: string }>()
</script>

<template>
  <p v-if="message" role="alert" class="rounded-xl bg-red-50 p-3 font-semibold text-red-800">
    {{ message }}
  </p>
</template>
