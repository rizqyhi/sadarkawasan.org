<template>
  <div class="p-4 md:p-8">
    <Card class="gap-0 overflow-hidden border-0 py-0 shadow-[5px_5px_20px_5px] shadow-brand/10">
      <CardHeader class="bg-linear-to-r from-brand/10 to-brand/5 p-6 md:p-8">
        <h2 class="text-2xl text-brand">
          <slot name="header" />
        </h2>
      </CardHeader>
      <CardContent class="p-6 md:p-8">
        <slot />
      </CardContent>
    </Card>
  </div>
</template>

<script setup>
import { Card, CardContent, CardHeader } from '@/components/ui/card'
</script>
