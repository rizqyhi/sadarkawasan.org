<template>
  <Alert>
    <TriangleExclamationPoint aria-hidden="true" />
    <AlertTitle class="line-clamp-none">{{ title }}</AlertTitle>
    <AlertDescription>
      Periksa koneksi internet Anda, lalu coba lagi.
      <Button variant="outline" class="mt-2 h-11" @click="$emit('retry')">Coba lagi</Button>
    </AlertDescription>
  </Alert>
</template>

<script setup>
import { TriangleExclamationPoint } from '@lucide/vue'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'

defineProps({
  title: { type: String, required: true }
})

defineEmits(['retry'])
</script>
