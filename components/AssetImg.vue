<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  src: string
  alt?: string
}>()

const resolvedSrc = computed(() => {
  if (/^(?:[a-z]+:)?\/\//i.test(props.src) || props.src.startsWith('data:')) {
    return props.src
  }
  const base = import.meta.env.BASE_URL || '/'
  const cleanBase = base.endsWith('/') ? base : `${base}/`
  return `${cleanBase}${props.src.replace(/^\/+/, '')}`
})
</script>

<template>
  <img :src="resolvedSrc" :alt="props.alt || ''" />
</template>
