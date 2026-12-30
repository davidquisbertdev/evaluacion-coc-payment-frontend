<script setup lang="ts">
import { useId } from 'vue'

defineProps<{ label: string; options: { value: string | number; label: string }[] }>()

const model = defineModel<string | number>({ required: true })
const id = useId()
</script>

<template>
  <div>
    <label :for="id" class="mb-2 block font-semibold">{{ label }}</label>
    <select
      :id="id"
      v-model="model"
      class="h-12 w-full rounded-xl border border-muted/60 bg-white px-3 text-base"
    >
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
  </div>
</template>
