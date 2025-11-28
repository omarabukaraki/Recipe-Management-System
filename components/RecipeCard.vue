<template>
  <UCard
    class="hover:shadow-lg transition-shadow cursor-pointer"
    @click="navigateToRecipe"
  >
    <template #header>
      <h3 class="text-xl font-semibold text-gray-900 dark:text-white">
        {{ recipe.name }}
      </h3>
    </template>

    <div>
      <div v-if="recipe.image" class="mb-3">
        <img
          :src="recipe.image"
          :alt="recipe.name"
          class="w-full h-48 object-cover rounded"
        />
      </div>
      <p class="text-sm text-gray-600 dark:text-gray-400 mb-3">
        {{ recipe.ingredients.length }} ingredient{{
          recipe.ingredients.length !== 1 ? "s" : ""
        }}
      </p>

      <div class="flex flex-wrap gap-1 mb-4">
        <UBadge
          v-for="(ingredient, index) in recipe.ingredients.slice(0, 3)"
          :key="index"
          color="primary"
          variant="subtle"
          size="xs"
        >
          {{ ingredient }}
        </UBadge>
        <UBadge
          v-if="recipe.ingredients.length > 3"
          color="primary"
          variant="subtle"
          size="xs"
        >
          +{{ recipe.ingredients.length - 3 }} more
        </UBadge>
      </div>

      <UButton
        :to="`/recipes/${recipe.id}`"
        color="primary"
        variant="soft"
        block
      >
        View Recipe
      </UButton>
    </div>
  </UCard>
</template>

<script setup lang="ts">
import type { Recipe } from "~/composables/useRecipes";

interface Props {
  recipe: Recipe;
}

const props = defineProps<Props>();

const navigateToRecipe = () => {
  navigateTo(`/recipes/${props.recipe.id}`);
};
</script>
