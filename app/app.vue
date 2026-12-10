<template>
  <UApp>
    <NuxtPage />
  </UApp>
</template>

<script setup lang="ts">
const { t } = useI18n()

const head = useLocaleHead()

useHead(() => ({
  htmlAttrs: {
    lang: head.value.htmlAttrs.lang
  },
  link: head.value.link,
  meta: head.value.meta
}))

defineOgImage('Portfolio', {
  title: 'Anderson Patricio',
  description: t('seo.role'),
  theme: '#111111',
  colorMode: 'dark'
})
</script>
