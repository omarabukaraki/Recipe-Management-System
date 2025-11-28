<template>
  <UModal v-model:open="isOpen" title="Confirm Delete">
    <template #body>
      <div class="space-y-4">
        <p class="text-gray-700 dark:text-gray-300">
          Are you sure you want to delete this recipe?
        </p>
        <div v-if="recipe" class="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <p class="font-semibold text-gray-900 dark:text-white">
            {{ recipe.name }}
          </p>
          <p
            v-if="recipe.cuisine"
            class="text-sm text-gray-600 dark:text-gray-400"
          >
            Cuisine: {{ recipe.cuisine }}
          </p>
        </div>

        <div class="flex justify-end gap-2 pt-4">
          <UButton
            type="button"
            color="primary"
            variant="ghost"
            @click="closeModal"
          >
            Cancel
          </UButton>
          <UButton
            type="button"
            color="error"
            :loading="isDeleting"
            @click="handleDelete"
          >
            Delete
          </UButton>
        </div>
      </div>
    </template>
  </UModal>
</template>

<script setup>
import { ref, computed } from "vue";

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

const emit = defineEmits(["update:modelValue", "confirm"]);

const isDeleting = ref(false);

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => {
    emit("update:modelValue", value);
  },
});

const closeModal = () => {
  isOpen.value = false;
};

const handleDelete = async () => {
  if (!props.recipe) return;

  isDeleting.value = true;
  try {
    emit("confirm", props.recipe);
    closeModal();
  } catch (err) {
    console.error("Error in delete confirmation:", err);
  } finally {
    isDeleting.value = false;
  }
};
</script>
