<template>
  <div>
    <AppHeader />
    <main>
      <AppHero id="home" />
      <AppCards id="projects" />
      <AppStack id="skills" />
      <AppYoutube id="youtube" />
      <AppAbout id="about" />
    </main>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('seo.title'),
  titleTemplate: '%s',
  description: () => t('seo.description'),
  ogDescription: () => t('seo.description')
})
</script>
