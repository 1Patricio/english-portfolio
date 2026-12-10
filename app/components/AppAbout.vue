<template>
  <UPageSection
    :title="t('about.title')"
    :description="t('about.bio')"
    orientation="horizontal"
    :features="features"
    :links="links"
  >
    <NuxtImg
      src="/graduation.jpg"
      width="448"
      height="547"
      quality="90"
      :alt="t('about.photoAlt')"
      class="w-full max-w-sm md:max-w-sm lg:max-w-md rounded-lg"
      loading="lazy"
      format="webp"
    />
  </UPageSection>
</template>

<script setup lang="ts">
import type { PageFeatureProps, ButtonProps } from '@nuxt/ui'

const { t } = useI18n()

const features = computed<PageFeatureProps[]>(() => [
  {
    title: t('about.experienceTitle'),
    description: t('about.experience'),
    icon: 'mdi:work-outline',
  },
  {
    title: t('about.postgradTitle'),
    description: t('about.postgrad'),
    icon: 'mdi:school-outline',
  },
  {
    title: t('about.academicTitle'),
    description: t('about.academic'),
    icon: 'mdi:university-outline',
  },
  {
    title: t('about.certificatesTitle'),
    description: t('about.certificates'),
    icon: 'mdi:certificate-outline',
  },
])

const links: ButtonProps[] = [
  {
    label: 'Email',
    to: 'mailto:andersongpatricio@hotmail.com',
    color: 'neutral',
    variant: 'subtle',
    trailingIcon: 'i-lucide-mail',
  },
  {
    label: 'LinkedIn',
    to: 'https://www.linkedin.com/in/andersongpatricio/',
    target: '_blank',
    color: 'neutral',
    variant: 'subtle',
    trailingIcon: 'uil:linkedin',
  },
  {
    label: 'Github',
    to: 'https://github.com/1Patricio',
    target: '_blank',
    color: 'neutral',
    variant: 'subtle',
    trailingIcon: 'uil:github',
  },
]
</script>

<style scoped>
:deep(*) {
  white-space: pre-line;
}
</style>
