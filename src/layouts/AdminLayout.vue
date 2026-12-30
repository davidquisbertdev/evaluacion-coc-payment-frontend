<script setup lang="ts">
const links = [
  { to: '/admin', label: 'Dashboard' },
  { to: '/admin/operadores', label: 'Operadores' },
  { to: '/admin/servicios', label: 'Servicios' },
  { to: '/admin/paquetes', label: 'Paquetes' },
  { to: '/admin/transacciones', label: 'Transacciones' },
  { to: '/admin/clientes', label: 'Clientes' },
]
</script>

<template>
  <div class="min-h-screen lg:flex">
    <aside class="bg-brand-dark p-4 text-white lg:w-60 lg:shrink-0 lg:py-6">
      <div class="px-3">
        <p class="text-2xl font-bold">Pagos COC</p>
        <p class="text-white/75">Panel administrativo</p>
      </div>
      <nav
        class="mt-4 flex gap-2 overflow-x-auto scrollbar-none lg:mt-6 lg:flex-col"
        aria-label="Módulos"
      >
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="shrink-0 rounded-lg px-3 py-3 leading-none font-semibold hover:bg-brand"
          exact-active-class="bg-accent! text-ink"
        >
          {{ link.label }}
        </RouterLink>
        <RouterLink to="/" class="shrink-0 rounded-lg px-3 py-2.5 underline lg:mt-6">
          Ir al portal
        </RouterLink>
      </nav>
    </aside>

    <main class="min-w-0 flex-1 px-4 py-6 sm:p-8">
      <RouterView />
    </main>
  </div>
</template>
