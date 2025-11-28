<template>
  <div>
    <div v-if="pending" class="flex justify-center items-center py-12">
      <UIcon
        name="i-heroicons-arrow-path"
        class="w-8 h-8 animate-spin text-primary-500"
      />
    </div>

    <div v-else-if="error" class="text-center py-12">
      <UAlert color="error" title="Error" :description="error.message" />
    </div>

    <div v-else>
      <UButton
        to="/"
        variant="ghost"
        icon="i-heroicons-arrow-left"
        class="mb-4"
      >
        Back
      </UButton>
      <h2 class="text-3xl font-semibold mb-6 text-gray-900 dark:text-white">
        All Recipes
      </h2>

      <div v-if="recipes && recipes.length === 0" class="text-center py-12">
        <p class="text-gray-500 dark:text-gray-400">No recipes found.</p>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <RecipeCard
          v-for="recipe in recipes"
          :key="recipe.id"
          :recipe="recipe"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: "user",
});

const { fetchRecipes } = useRecipes();
const { data: recipes, pending, error } = await fetchRecipes();
</script>
