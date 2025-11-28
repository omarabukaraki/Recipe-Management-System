<template>
  <div>
    <div v-if="pending" class="flex justify-center items-center py-12 h-[80vh]">
      <UIcon
        name="i-heroicons-arrow-path"
        class="w-8 h-8 animate-spin text-primary-500"
      />
    </div>

    <div v-else-if="error" class="text-center py-12">
      <UAlert color="error" title="Error" :description="error.message" />
    </div>

    <div v-else-if="recipe">
      <div class="mb-6">
        <UButton
          to="/recipes"
          variant="ghost"
          icon="i-heroicons-arrow-left"
          class="mb-4"
        >
          Back to Recipes
        </UButton>
      </div>

      <div class="max-w-4xl">
        <div v-if="recipe.image" class="mb-6">
          <img
            :src="recipe.image"
            :alt="recipe.name"
            class="w-full h-96 object-cover rounded-lg"
          />
        </div>

        <h1 class="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
          {{ recipe.name }}
        </h1>

        <div class="flex flex-wrap gap-4 mb-6">
          <UBadge
            variant="subtle"
            class="bg-yellow-500/20 border border-yellow-500 text-yellow-500"
          >
            {{ recipe.cuisine }}
          </UBadge>
          <UBadge
            variant="subtle"
            class="bg-blue-500/20 border border-blue-500 text-blue-500"
          >
            {{ recipe.difficulty }}
          </UBadge>
          <UBadge
            variant="subtle"
            class="bg-red-500/20 border border-red-500 text-red-500"
          >
            {{ recipe.servings }} servings
          </UBadge>
          <UBadge
            variant="subtle"
            class="bg-purple-500/20 border border-purple-500 text-purple-500"
          >
            {{ recipe.prepTimeMinutes + recipe.cookTimeMinutes }} min
          </UBadge>
          <UBadge variant="subtle">
            {{ recipe.caloriesPerServing }} cal/serving
          </UBadge>
        </div>

        <div
          v-if="recipe.tags && recipe.tags.length > 0"
          class="flex flex-wrap gap-2 mb-6"
        >
          <UBadge v-for="tag in recipe.tags" :key="tag" variant="subtle">
            {{ tag }}
          </UBadge>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <UCard>
            <template #header>
              <h2 class="text-2xl font-semibold">Ingredients</h2>
            </template>

            <ul class="space-y-2">
              <li
                v-for="(ingredient, index) in recipe.ingredients"
                :key="index"
                class="flex items-center gap-2"
              >
                <UIcon
                  name="i-heroicons-check-circle"
                  class="w-5 h-5 text-primary-500"
                />
                <span class="text-gray-700 dark:text-gray-300">{{
                  ingredient
                }}</span>
              </li>
            </ul>
          </UCard>

          <UCard>
            <template #header>
              <h2 class="text-2xl font-semibold">Instructions</h2>
            </template>

            <ol class="space-y-3 list-decimal list-inside">
              <li
                v-for="(instruction, index) in recipe.instructions"
                :key="index"
                class="text-gray-700 dark:text-gray-300"
              >
                {{ instruction }}
              </li>
            </ol>
          </UCard>
        </div>

        <UCard v-if="recipe.mealType && recipe.mealType.length > 0">
          <template #header>
            <h2 class="text-xl font-semibold">Meal Type</h2>
          </template>
          <div class="flex flex-wrap gap-2">
            <UBadge
              v-for="mealType in recipe.mealType"
              :key="mealType"
              variant="subtle"
            >
              {{ mealType }}
            </UBadge>
          </div>
        </UCard>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: "user",
});

const route = useRoute();
const recipeId = parseInt(route.params.id as string);

const { fetchRecipeById } = useRecipes();
const { data: recipe, pending, error } = await fetchRecipeById(recipeId);
</script>
