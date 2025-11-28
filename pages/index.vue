<template>
  <div class="md:h-[calc(100vh-64px)] flex items-center justify-center">
    <div class="max-w-5xl mx-auto text-center">
      <h1 class="md:text-5xl text-3xl font-bold mb-6 light:text-white">
        Welcome to Recipe Management System
      </h1>
      <div class="mb-12 flex flex-col items-center justify-center">
        <h2
          class="text-xl md:text-2xl lg:text-3xl mb-4 text-gray-300 light:text-gray-900 font-light"
        >
          Discover and manage your favorite recipes
        </h2>
        <p class="text-lg text-gray-400 light:text-gray-800 mt-4 mx-auto">
          Create, organize, and share delicious recipes with ease. Your culinary
          journey starts here.
        </p>
      </div>
      <div
        class="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
      >
        <UButton
          size="xl"
          color="primary"
          @click="$router.push('/recipes')"
          class="cursor-pointer px-8 py-6 text-lg font-semibold shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
          icon="i-heroicons-book-open"
        >
          Browse Recipes
        </UButton>
        <UButton
          size="xl"
          color="primary"
          @click="$router.push('/admin/recipes')"
          class="cursor-pointer px-8 py-6 text-lg font-semibold shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 bg-white dark:bg-gray-800 text-primary-600 dark:text-primary-400 border-2 border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-950"
          variant="outline"
          icon="i-heroicons-cog-6-tooth"
        >
          Admin Panel
        </UButton>
      </div>

      <FeatureCards />
    </div>
  </div>
</template>
