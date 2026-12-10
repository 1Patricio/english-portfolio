<template>
  <UPageSection
    :title="t('youtube.title')"
    :description="t('youtube.description')"
    orientation="horizontal"
    reverse
    :links="links"
  >
    <NuxtImg
      src="/youtube.webp"
      :alt="t('youtube.imageAlt')"
      width="576"
      height="286"
      format="webp"
      class="w-full rounded-lg shadow-2xl ring ring-default"
      loading="lazy"
    />
  </UPageSection>
</template>

<script setup lang="ts">
import type { ButtonProps } from '@nuxt/ui'

const { t } = useI18n()

const links = computed<ButtonProps[]>(() => [
  {
    label: t('youtube.watch'),
    to: 'https://www.youtube.com/@AndersonPatricioDev',
    target: '_blank',
    color: 'neutral',
    variant: 'subtle',
    trailingIcon: 'mdi:youtube',
  },
])
</script>
