<template>
  <UModal
    v-model:open="isOpen"
    :title="isEditMode ? 'Edit Recipe' : 'Create Recipe'"
  >
    <template #body>
      <UForm :state="formState" @submit="handleSubmit">
        <div class="grid grid-cols-2 gap-4">
          <UFormGroup label="Name" name="name" required>
            <UInput
              v-model="formState.name"
              placeholder="Recipe name"
              class="w-full"
            />
          </UFormGroup>

          <UFormGroup label="Cuisine" name="cuisine" required>
            <UInput
              v-model="formState.cuisine"
              placeholder="e.g., Italian, Mexican"
              class="w-full"
            />
          </UFormGroup>

          <UFormGroup label="Image URL" name="image">
            <UInput
              v-model="formState.image"
              placeholder="https://example.com/image.jpg"
              class="w-full"
            />
          </UFormGroup>

          <UFormGroup label="Difficulty" name="difficulty" required>
            <USelect
              v-model="formState.difficulty"
              :options="['Easy', 'Medium', 'Hard']"
              placeholder="Select difficulty"
              class="w-full"
            />
          </UFormGroup>

          <UFormGroup
            label="Prep Time (minutes)"
            name="prepTimeMinutes"
            required
          >
            <UInput
              v-model.number="formState.prepTimeMinutes"
              type="number"
              placeholder="30"
              class="w-full"
            />
          </UFormGroup>

          <UFormGroup
            label="Cook Time (minutes)"
            name="cookTimeMinutes"
            required
          >
            <UInput
              v-model.number="formState.cookTimeMinutes"
              type="number"
              placeholder="45"
              class="w-full"
            />
          </UFormGroup>

          <UFormGroup label="Servings" name="servings" required>
            <UInput
              v-model.number="formState.servings"
              type="number"
              placeholder="4"
              class="w-full"
            />
          </UFormGroup>

          <UFormGroup
            label="Calories per Serving"
            name="caloriesPerServing"
            required
          >
            <UInput
              v-model.number="formState.caloriesPerServing"
              type="number"
              placeholder="250"
              class="w-full"
            />
          </UFormGroup>

          <UFormGroup label="Ingredients" name="ingredients" required>
            <UTextarea
              v-model="ingredientsText"
              placeholder="Enter ingredients, one per line"
              rows="4"
              class="w-full"
            />
          </UFormGroup>

          <UFormGroup label="Instructions" name="instructions" required>
            <UTextarea
              v-model="instructionsText"
              placeholder="Enter instructions, one per line"
              rows="4"
              class="w-full"
            />
          </UFormGroup>

          <UFormGroup label="Tags" name="tags">
            <UInput
              v-model="tagsText"
              placeholder="Enter tags separated by commas"
              class="w-full"
            />
          </UFormGroup>

          <UFormGroup label="Meal Type" name="mealType">
            <UInput
              v-model="mealTypeText"
              placeholder="Enter meal types separated by commas"
              class="w-full"
            />
          </UFormGroup>

          <UFormGroup label="User ID" name="userId" required>
            <UInput
              v-model.number="formState.userId"
              type="number"
              placeholder="1"
              class="w-full"
            />
          </UFormGroup>
        </div>
        <div class="flex justify-end gap-2 pt-4">
          <UButton
            type="button"
            color="gray"
            variant="ghost"
            @click="closeModal"
          >
            Cancel
          </UButton>
          <UButton type="submit" color="primary" :loading="isSubmitting">
            {{ isEditMode ? "Update Recipe" : "Create Recipe" }}
          </UButton>
        </div>
      </UForm>
    </template>
  </UModal>
</template>

<script setup>
import { ref, computed, watch } from "vue";
const toast = useToast();
const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  recipe: {
    type: Object,
    default: null,
  },
});

const emit = defineEmits(["update:modelValue", "success"]);
const isSubmitting = ref(false);
const editingRecipeId = ref(null);
const { createRecipe, updateRecipe } = useRecipes();
const isEditMode = computed(() => !!props.recipe && !!editingRecipeId.value);

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => {
    emit("update:modelValue", value);
    if (!value) {
      resetForm();
    }
  },
});

const formState = ref({
  name: "",
  cuisine: "",
  image: "",
  difficulty: "Easy",
  prepTimeMinutes: 0,
  cookTimeMinutes: 0,
  servings: 1,
  caloriesPerServing: 0,
  userId: 1,
});

const ingredientsText = ref("");
const instructionsText = ref("");
const tagsText = ref("");
const mealTypeText = ref("");

const resetForm = () => {
  formState.value = {
    name: "",
    cuisine: "",
    image: "",
    difficulty: "Easy",
    prepTimeMinutes: 0,
    cookTimeMinutes: 0,
    servings: 1,
    caloriesPerServing: 0,
    userId: 1,
  };
  ingredientsText.value = "";
  instructionsText.value = "";
  tagsText.value = "";
  mealTypeText.value = "";
  editingRecipeId.value = null;
};

const populateForm = (recipe) => {
  if (!recipe) return;
  editingRecipeId.value = recipe.id;
  formState.value = {
    name: recipe.name || "",
    cuisine: recipe.cuisine || "",
    image: recipe.image || "",
    difficulty: recipe.difficulty || "Easy",
    prepTimeMinutes: recipe.prepTimeMinutes || 0,
    cookTimeMinutes: recipe.cookTimeMinutes || 0,
    servings: recipe.servings || 1,
    caloriesPerServing: recipe.caloriesPerServing || 0,
    userId: recipe.userId || 1,
  };
  ingredientsText.value = Array.isArray(recipe.ingredients)
    ? recipe.ingredients.join("\n")
    : "";
  instructionsText.value = Array.isArray(recipe.instructions)
    ? recipe.instructions.join("\n")
    : "";
  tagsText.value = Array.isArray(recipe.tags) ? recipe.tags.join(", ") : "";
  mealTypeText.value = Array.isArray(recipe.mealType)
    ? recipe.mealType.join(", ")
    : "";
};

watch(
  () => props.recipe,
  (newRecipe) => {
    if (newRecipe && props.modelValue) {
      populateForm(newRecipe);
    } else if (!newRecipe && props.modelValue) {
      resetForm();
    }
  },
  { immediate: true }
);

watch(
  () => props.modelValue,
  (isOpen) => {
    if (isOpen) {
      if (props.recipe) {
        populateForm(props.recipe);
      } else {
        resetForm();
      }
    } else {
      resetForm();
    }
  }
);

const closeModal = () => {
  isOpen.value = false;
};

const handleSubmit = async () => {
  isSubmitting.value = true;
  try {
    const recipeData = {
      ...formState.value,
      ingredients: ingredientsText.value
        .split("\n")
        .map((item) => item.trim())
        .filter((item) => item.length > 0),
      instructions: instructionsText.value
        .split("\n")
        .map((item) => item.trim())
        .filter((item) => item.length > 0),
      tags: tagsText.value
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag.length > 0),
      mealType: mealTypeText.value
        .split(",")
        .map((type) => type.trim())
        .filter((type) => type.length > 0),
    };

    let result;
    if (isEditMode.value && editingRecipeId.value) {
      result = await updateRecipe(editingRecipeId.value, recipeData);
    } else {
      result = await createRecipe(recipeData);
    }
    resetForm();
    closeModal();
    emit("success", result.recipe);
  } catch (err) {
    toast.add({
      title: "Error",
      description: isEditMode.value
        ? "Failed to update recipe."
        : "Failed to create recipe.",
      color: "error",
    });
  } finally {
    isSubmitting.value = false;
  }
};
</script>
