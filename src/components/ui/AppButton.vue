<script setup lang="ts">
withDefaults(defineProps<{ type?: 'button' | 'submit'; variant?: 'primary' | 'secondary' }>(), {
  type: 'button',
  variant: 'primary',
})

const styles = {
  primary: 'border-brand bg-brand text-white hover:bg-brand-dark',
  secondary: 'border-brand bg-white text-brand hover:bg-brand-soft',
}
</script>

<template>
  <button
    :type="type"
    class="rounded-xl border-2 px-6 py-3 font-bold disabled:opacity-60"
    :class="styles[variant]"
  >
    <slot />
  </button>
</template>
