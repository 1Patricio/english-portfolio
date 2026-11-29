<template>
  <div>
    <AppHeader />
    <main>
      <AppHero id="home" />
      <AppCards id="projects" />
      <AppStack id="skills"/>
      <AppAbout id="about" />
    </main>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Anderson Patricio | Full Stack Developer',
  titleTemplate: '%s'
})
</script>
