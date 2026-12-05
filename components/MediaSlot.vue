<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps<{
  src: string
  filename: string
  label: string
  hint: string
  height?: string
  aspectRatio?: string
  fit?: 'contain' | 'cover'
}>()

const hasError = ref(false)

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
  <div
    class="demo-slot"
    :class="hasError ? 'is-empty' : 'is-filled'"
    :style="props.aspectRatio ? { width: '100%', aspectRatio: props.aspectRatio } : { height: props.height || '100%' }"
  >
    <img
      v-if="!hasError"
      :src="resolvedSrc"
      :alt="props.label"
      :style="{ objectFit: props.fit || 'contain' }"
      data-optional-media="true"
      @error="hasError = true"
    />
    <div v-if="hasError" class="relative z-1 px-4">
      <span class="demo-slot-badge">{{ props.filename }}</span>
      <div class="demo-slot-title text-sm font-semibold">{{ props.label }}</div>
      <div class="demo-slot-hint mt-1 text-xs font-mono leading-relaxed">{{ props.hint }}</div>
    </div>
  </div>
</template>
