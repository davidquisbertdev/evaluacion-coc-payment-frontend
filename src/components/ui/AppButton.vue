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
    class="rounded-full border-2 min-h-12 px-4 py-3.5 font-semibold disabled:opacity-60 leading-none"
    :class="styles[variant]"
  >
    <slot />
  </button>
</template>
