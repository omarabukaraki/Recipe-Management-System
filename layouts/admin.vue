<template>
  <div
    class="min-h-screen flex flex-col lg:flex-row bg-gray-50 dark:bg-gray-900"
  >
    <div
      class="lg:hidden bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4 flex items-center justify-between"
    >
      <h2 class="text-xl font-bold text-gray-900 dark:text-white">
        Admin Panel
      </h2>
      <UButton
        :icon="sidebarOpen ? 'i-heroicons-x-mark' : 'i-heroicons-bars-3'"
        variant="ghost"
        @click="sidebarOpen = !sidebarOpen"
      />
    </div>

    <aside
      :class="[
        'w-full lg:w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 shrink-0 transition-transform duration-300 ease-in-out',
        sidebarOpen ? 'block' : 'hidden lg:block',
      ]"
    >
      <div class="p-4 lg:p-6">
        <h2
          class="hidden lg:block text-2xl font-bold text-gray-900 dark:text-white mb-8"
        >
          Admin Panel
        </h2>
        <nav class="space-y-2">
          <NuxtLink
            to="/"
            class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            @click="sidebarOpen = false"
          >
            <UIcon name="i-heroicons-home" class="w-5 h-5" />
            <span>Home</span>
          </NuxtLink>
          <NuxtLink
            to="/admin/recipes"
            class="flex items-center gap-3 px-2 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            active-class="bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 font-medium"
            @click="sidebarOpen = false"
          >
            <UIcon name="i-heroicons-clipboard-document-list" class="w-5 h-5" />
            <span>Recipe Management</span>
          </NuxtLink>
        </nav>
      </div>
    </aside>

    <main class="flex-1 p-4 lg:p-8 w-full overflow-x-hidden">
      <slot></slot>
    </main>
  </div>
</template>

<script setup lang="ts">
const sidebarOpen = ref(false);
</script>
