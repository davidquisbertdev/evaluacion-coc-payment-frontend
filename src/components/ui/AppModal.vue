<script setup lang="ts">
import { onMounted, useTemplateRef } from 'vue'

defineProps<{ title: string }>()
const emit = defineEmits<{ close: [] }>()

// <dialog> del navegador: se cierra con Escape y bloquea el fondo.
const dialog = useTemplateRef('dialog')
onMounted(() => dialog.value?.showModal())
</script>

<template>
  <dialog
    ref="dialog"
    :aria-label="title"
    class="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl bg-white p-5 text-ink backdrop:bg-ink/60 sm:p-7"
    @close="emit('close')"
  >
    <div class="mb-5 flex items-center justify-between gap-4">
      <h2 class="text-2xl font-bold">{{ title }}</h2>
      <button
        type="button"
        class="rounded-full px-3 py-2 font-bold text-black hover:bg-brand-soft leading-none"
        @click="dialog?.close()"
      >
        X
      </button>
    </div>
    <slot />
  </dialog>
</template>
