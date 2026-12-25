<template>
  <div class="mx-auto max-w-5xl px-4 pt-6 pb-12 sm:px-6 wide:px-10 wide:pt-10">
    <header class="mb-8">
      <slot name="before" />
      <h1 class="text-3xl font-bold tracking-tight sm:text-4xl"><slot name="header" /></h1>
      <p v-if="$slots.intro" class="mt-3 max-w-prose text-muted-foreground"><slot name="intro" /></p>
    </header>
    <slot />
  </div>
</template>
