<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ inheritAttrs: false })
defineProps<{ label: string }>()

const model = defineModel<string>({ required: true })
const id = useId()
</script>

<template>
  <div>
    <label :for="id" class="mb-2 block font-semibold">{{ label }}</label>
    <input
      :id="id"
      v-model.trim="model"
      v-bind="$attrs"
      autocomplete="off"
      class="h-12 w-full rounded-xl border border-muted/60 bg-white px-4 text-lg"
    />
  </div>
</template>
