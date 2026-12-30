<script setup lang="ts">
const links = [
  { to: '/', label: 'Recargas' },
  { to: '/paquetes', label: 'Paquetes' },
  { to: '/facturas', label: 'Facturas' },
  { to: '/consulta', label: 'Consultar' },
]
</script>

<template>
  <header class="bg-brand-dark text-white">
    <div
      class="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:gap-8 sm:px-6"
    >
      <span class="text-2xl font-bold">Pagos COC</span>
      <nav class="grid grid-cols-4 gap-1 sm:flex" aria-label="Operaciones">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="rounded-lg py-3 text-center text-sm font-semibold hover:bg-brand sm:px-4 sm:text-base"
          exact-active-class="bg-accent! text-ink"
        >
          {{ link.label }}
        </RouterLink>
      </nav>
    </div>
  </header>

  <main class="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
    <RouterView />
  </main>
</template>
