<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ inheritAttrs: false })
const props = defineProps<{
  label: string
  only?: 'digits' | 'decimal'
}>()

const model = defineModel<string>({ required: true })
const id = useId()

function clean(value: string): string {
  if (props.only === 'digits') return value.replace(/\D/g, '')
  if (props.only === 'decimal') {
    const allowed = value.replace(/[^\d.,]/g, '')
    return allowed.match(/^\d{0,5}(?:[.,]\d{0,2})?/)?.[0] ?? ''
  }
  return value
}

function onInput(event: Event) {
  const input = event.target as HTMLInputElement
  const value = clean(input.value)
  if (input.value !== value) input.value = value
  model.value = value
}
</script>

<template>
  <div>
    <label :for="id" class="mb-2 block font-semibold">{{ label }}</label>
    <input
      :id="id"
      :value="model"
      v-bind="$attrs"
      autocomplete="off"
      class="h-12 w-full rounded-xl border border-muted/60 bg-white px-4 text-lg"
      @input="onInput"
    />
  </div>
</template>
