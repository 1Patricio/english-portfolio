<template>
  <UHeader>
    <template #title>
      Anderson Patricio
    </template>

    <UNavigationMenu :items="items" />

    <template #right>
      <LanguageSelect class="hidden sm:inline-flex w-36" />
      <UColorModeButton />
    </template>

    <template #body>
      <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5" />
      <LanguageSelect class="sm:hidden w-full mt-4" />
    </template>
  </UHeader>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const { t } = useI18n()

const items = computed<NavigationMenuItem[]>(() => [
  {
    label: t('nav.home'),
    to: '#home',
  },
  {
    label: t('nav.projects'),
    to: '#projects',
  },
  {
    label: t('nav.skills'),
    to: '#skills',
  },
  {
    label: t('nav.youtube'),
    to: '#youtube',
  },
  {
    label: t('nav.about'),
    to: '#about',
  },
  {
    label: 'Github',
    to: 'https://github.com/1Patricio',
    target: '_blank',
    icon: 'mdi:github'
  },
])
</script>
