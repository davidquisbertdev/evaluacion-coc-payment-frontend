<script setup lang="ts">
import AppButton from '@/components/ui/AppButton.vue'
import AppModal from '@/components/ui/AppModal.vue'

defineProps<{ name: string; loading: boolean }>()
defineEmits<{ confirm: []; close: [] }>()
</script>

<template>
  <AppModal :title="`¿Eliminar ${name}?`" @close="$emit('close')">
    <p class="text-muted">
      Dejará de aparecer en el portal. Sus transacciones se conservan y podrás volver a activarlo.
    </p>
    <AppButton class="mt-6 w-full" :disabled="loading" @click="$emit('confirm')">
      {{ loading ? 'Eliminando...' : 'Sí, eliminar' }}
    </AppButton>
  </AppModal>
</template>
