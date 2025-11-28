<template>
  <div class="relative">
    <Aurora
      :color-stops="['#FF6600', '#FF6620', '#FF6640']"
      :amplitude="1.0"
      :blend="0.5"
      :speed="1.0"
      :intensity="1.0"
      class="absolute top-0 left-0 w-full h-full z-0"
    />
    <div class="container mx-auto px-4 py-8 z-10 relative">
      <slot></slot>
    </div>
  </div>
</template>
