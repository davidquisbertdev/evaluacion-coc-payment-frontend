<script setup lang="ts">
defineProps<{ columns: string[]; loading?: boolean; empty?: boolean }>()
</script>

<template>
  <div class="overflow-x-auto rounded-2xl border border-line bg-white">
    <table class="w-full text-left whitespace-nowrap">
      <thead class="bg-brand-soft">
        <tr>
          <th v-for="column in columns" :key="column" scope="col" class="px-4 py-3 font-semibold">
            {{ column }}
          </th>
        </tr>
      </thead>
      <tbody class="divide-y divide-line/60 [&_td]:px-4 [&_td]:py-3">
        <slot />
      </tbody>
    </table>
    <p v-if="loading" class="p-6 text-muted">Cargando...</p>
    <p v-else-if="empty" class="p-6 text-muted">No hay registros que mostrar.</p>
  </div>
</template>
