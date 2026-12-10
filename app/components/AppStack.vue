<template>
  <UContainer class="pb-20">
    <UPageCTA
      :title="t('skills.title')"
      variant="naked"
      :ui="{
        container: 'pb-4!'
      }"
    />
    <UPageLogos
      marquee
      :items="[
        'logos:html-5',
        'logos:vue',
        'vscode-icons:file-type-quasar',
        'logos:daisyui',
        'skill-icons:vuetify-light',
        'material-icon-theme:nuxt',
        'logos:pinia',
        'devicon:react',
        'logos:flutter',
        'skill-icons:javascript',
        'skill-icons:typescript',
        'logos:nodejs-icon',
        'logos:nestjs',
        'simple-icons:mongoose',
        'bxl:spring-boot',
        'devicon:java',
        'skill-icons:docker',
      ]"
    />
  </UContainer>
</template>

<script setup lang="ts">
const { t } = useI18n()
</script>
