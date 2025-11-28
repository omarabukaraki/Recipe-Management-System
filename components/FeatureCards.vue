<template>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
    <div
      v-for="feature in features"
      :key="feature.title"
      class="p-6 rounded-2xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200 dark:border-gray-700 hover:border-primary-400 transition-all duration-300 hover:shadow-lg"
    >
      <div
        class="w-16 h-16 mx-auto mb-4 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center"
      >
        <UIcon
          :name="feature.icon"
          class="w-8 h-8 text-primary-600 dark:text-primary-400"
        />
      </div>
      <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">
        {{ feature.title }}
      </h3>
      <p class="text-gray-600 dark:text-gray-400">
        {{ feature.description }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
const features = [
  {
    title: 'Explore Recipesa',
    description: 'Browse through a vast collection of delicious recipes from around the world',
    icon: 'i-heroicons-book-open'
  },
  {
    title: 'Create & Edit',
    description: 'Add your own recipes and customize them to your liking',
    icon: 'i-heroicons-pencil-square'
  },
  {
    title: 'Organize Easily',
    description: 'Keep your recipes organized and easily accessible',
    icon: 'i-heroicons-check-circle'
  }
]
</script>

