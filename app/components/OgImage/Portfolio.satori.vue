<script setup lang="ts">
// Based on the NuxtSeo community template from nuxt-og-image v5 (https://nuxtseo.com/)
const props = withDefaults(defineProps<{
  title?: string
  description?: string
  theme?: string
  colorMode?: 'light' | 'dark'
}>(), {
  title: 'title',
  description: undefined,
  theme: '#00dc82',
  colorMode: 'light'
})

const siteConfig = useSiteConfig()

const themeHex = computed(() => {
  const value = props.theme.startsWith('#') ? props.theme : `#${props.theme}`
  return /^#(?:[0-9a-f]{3}){1,2}$/i.test(value) ? value : '#ffffff'
})

const themeRgb = computed(() => {
  let hex = themeHex.value.slice(1)
  if (hex.length === 3)
    hex = hex.split('').map(c => c + c).join('')
  return hex.match(/.{2}/g)!.map(v => Number.parseInt(v, 16)).join(', ')
})

const isDark = computed(() => props.colorMode === 'dark')
</script>

<template>
  <div
    class="w-full h-full flex justify-between relative p-[60px]"
    :class="isDark ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'"
  >
    <div
      class="flex absolute top-0 right-[-100%]"
      :style="{
        width: '200%',
        height: '200%',
        backgroundImage: `radial-gradient(circle, rgba(${themeRgb}, 0.5) 0%, ${isDark ? 'rgba(5, 5, 5, 0.3)' : 'rgba(255, 255, 255, 0.7)'} 50%, ${isDark ? 'rgba(5, 5, 5, 0)' : 'rgba(255, 255, 255, 0)'} 70%)`
      }"
    />
    <div class="h-full w-full flex flex-col justify-between relative">
      <div class="flex flex-col w-full max-w-[65%]">
        <h1
          class="m-0 font-bold mb-[30px] text-[75px]"
          style="display: block; text-overflow: ellipsis;"
          :style="{ lineClamp: description ? 2 : 3 }"
        >
          {{ title }}
        </h1>
        <p
          v-if="description"
          class="text-[35px] leading-12"
          :class="isDark ? 'text-gray-300' : 'text-gray-700'"
          style="display: block; line-clamp: 3; text-overflow: ellipsis;"
        >
          {{ description }}
        </p>
      </div>
      <div class="flex flex-row justify-center items-center text-left w-full">
        <svg height="50" width="50" class="mr-3" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path
            :fill="themeHex"
            d="M62.3,-53.9C74.4,-34.5,73.5,-9,67.1,13.8C60.6,36.5,48.7,56.5,30.7,66.1C12.7,75.7,-11.4,74.8,-31.6,65.2C-51.8,55.7,-67.9,37.4,-73.8,15.7C-79.6,-6,-75.1,-31.2,-61.1,-51C-47.1,-70.9,-23.6,-85.4,0.8,-86C25.1,-86.7,50.2,-73.4,62.3,-53.9Z"
            transform="translate(100 100)"
          />
        </svg>
        <p v-if="siteConfig.name" style="font-size: 25px;" class="font-bold">
          {{ siteConfig.name }}
        </p>
      </div>
    </div>
  </div>
</template>
