<template>
  <div class="w-full max-w-full">
    <div
      class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6"
    >
      <h1 class="text-2xl sm:text-3xl font-bold">Recipe Management</h1>
      <UButton
        label="Create Recipe"
        color="primary"
        @click="openCreateModal"
        class="w-full sm:w-auto"
      />
    </div>

    <div v-if="pending" class="flex justify-center items-center py-12">
      <UIcon
        name="i-heroicons-arrow-path"
        class="w-8 h-8 animate-spin text-primary-500"
      />
    </div>

    <div v-else-if="error" class="text-center py-12">
      <UAlert color="error" title="Error" :description="error.message" />
    </div>

    <template v-else>
      <div class="lg:hidden space-y-4">
        <div
          v-for="recipe in recipes"
          :key="recipe.id"
          class="bg-white dark:bg-gray-800 rounded-lg shadow p-4 border border-gray-200 dark:border-gray-700"
        >
          <div class="flex gap-4">
            <img
              v-if="recipe.image"
              :src="recipe.image"
              :alt="recipe.name"
              class="w-20 h-20 object-cover rounded shrink-0"
            />
            <div class="flex-1 min-w-0">
              <h3
                class="font-semibold text-lg text-gray-900 dark:text-white truncate"
              >
                {{ recipe.name }}
              </h3>
              <div
                class="mt-2 space-y-1 text-sm text-gray-600 dark:text-gray-400"
              >
                <p>
                  <span class="font-medium">Cuisine:</span> {{ recipe.cuisine }}
                </p>
                <p>
                  <span class="font-medium">Difficulty:</span>
                  {{ recipe.difficulty }}
                </p>
                <p>
                  <span class="font-medium">Rating:</span> {{ recipe.rating }}/5
                </p>
                <p>
                  <span class="font-medium">Meal Type:</span>
                  {{ recipe.mealType }}
                </p>
              </div>
              <div
                v-if="recipe.tags && recipe.tags.length > 0"
                class="mt-2 flex flex-wrap gap-1"
              >
                <span
                  v-for="tag in recipe.tags.slice(0, 3)"
                  :key="tag"
                  class="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 rounded"
                >
                  {{ tag }}
                </span>
                <span
                  v-if="recipe.tags.length > 3"
                  class="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 rounded"
                >
                  +{{ recipe.tags.length - 3 }}
                </span>
              </div>
              <div class="mt-4 flex gap-2">
                <UButton
                  label="Edit"
                  color="primary"
                  size="sm"
                  @click="openEditModal(recipe)"
                />
                <UButton
                  label="Delete"
                  color="error"
                  variant="outline"
                  size="sm"
                  @click="openDeleteModal(recipe)"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="hidden lg:block overflow-x-auto">
        <UTable ref="table" :data="recipes || []" :columns="columns" sticky />
      </div>
    </template>

    <CreateRecipeModal
      v-model="isModalOpen"
      :recipe="editingRecipe || []"
      @success="handleRecipeCreated"
    />

    <DeleteConfirmModal
      v-model="isDeleteModalOpen"
      :recipe="deletingRecipe || []"
      @confirm="handleDeleteConfirm"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, h } from "vue";
import type { Recipe } from "~/composables/useRecipes";

const toast = useToast();
definePageMeta({
  layout: "admin",
});

const isModalOpen = ref(false);
const editingRecipe = ref<Recipe | null>(null);
const isDeleteModalOpen = ref(false);
const deletingRecipe = ref<Recipe | null>(null);
const { fetchRecipes, updateRecipe, deleteRecipe } = useRecipes();

const { data: recipes, pending, error, refresh } = await fetchRecipes();

const handleRecipeCreated = async () => {
  const wasEditing = !!editingRecipe.value;
  await refresh();
  editingRecipe.value = null;
  toast.add({
    title: "Success",
    description: wasEditing
      ? "Recipe updated successfully."
      : "Recipe created successfully.",
    color: "success",
  });
};

const openEditModal = (recipe: Recipe) => {
  editingRecipe.value = recipe;
  isModalOpen.value = true;
};

const openCreateModal = () => {
  editingRecipe.value = null;
  isModalOpen.value = true;
};

const openDeleteModal = (recipe: Recipe) => {
  deletingRecipe.value = recipe;
  isDeleteModalOpen.value = true;
};

const handleDeleteConfirm = async (recipe: Recipe | null) => {
  if (!recipe) return;

  const result = await deleteRecipe(recipe.id);
  if (result.error) {
    toast.add({
      title: "Error",
      description: "Failed to delete recipe.",
      color: "error",
    });
  } else {
    await refresh();
    toast.add({
      title: "Success",
      description: "Recipe deleted successfully.",
      color: "success",
    });
  }
  deletingRecipe.value = null;
};

const columns = [
  { accessorKey: "id", header: "ID" },
  {
    accessorKey: "image",
    header: "Image",
    cell: ({ row }: { row: { original: Recipe } }) => {
      return h("img", {
        src: row.original.image,
        class: "w-12 h-12 sm:w-16 sm:h-16 object-cover rounded",
      });
    },
  },
  { accessorKey: "name", header: "Name" },
  { accessorKey: "cuisine", header: "Cuisine" },
  { accessorKey: "difficulty", header: "Difficulty" },
  { accessorKey: "rating", header: "Rating" },
  { accessorKey: "mealType", header: "Meal Type" },
  {
    accessorKey: "tags",
    header: "Tags",
    cell: ({ row }: { row: { original: Recipe } }) => {
      return h("span", row.original.tags?.join(", ") || "-");
    },
  },
  {
    accessorKey: "actions",
    header: "Actions",
    cell: ({ row }: { row: { original: Recipe } }) => {
      return h("div", { class: "flex flex-col sm:flex-row gap-2" }, [
        h("UButton", {
          innerHTML: "Edit",
          class:
            "px-3 py-1.5 sm:px-4 sm:py-2 text-sm sm:text-base bg-blue-600 text-white rounded cursor-pointer hover:bg-blue-700 whitespace-nowrap",
          onClick: () => {
            openEditModal(row.original);
          },
        }),
        h("UButton", {
          innerHTML: "Delete",
          class:
            "px-3 py-1.5 sm:px-4 sm:py-2 text-sm sm:text-base bg-red-600 text-white rounded cursor-pointer hover:bg-red-700 whitespace-nowrap",
          onClick: () => {
            openDeleteModal(row.original);
          },
        }),
      ]);
    },
  },
];
</script>
