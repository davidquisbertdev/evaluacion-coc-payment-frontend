<script setup lang="ts">
import { useId } from 'vue'

defineProps<{ label: string; options: { value: string | number; label: string }[] }>()

const model = defineModel<string | number>({ required: true })
const id = useId()
</script>

<template>
  <div>
    <label :for="id" class="mb-2 block font-semibold">{{ label }}</label>
    <div class="relative">
      <select
        :id="id"
        v-model="model"
        class="h-12 w-full cursor-pointer appearance-none rounded-xl border border-muted/60 bg-white pr-11 pl-4 text-base"
      >
        <option v-for="option in options" :key="option.value" :value="option.value">
          {{ option.label }}
        </option>
      </select>
      <svg
        class="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M3 6l5 5 5-5" />
      </svg>
    </div>
  </div>
</template>
