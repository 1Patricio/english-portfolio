<template>
  <UContainer>
    <UPageCTA
      :title="t('projects.title')"
      :description="t('projects.description')"
      variant="naked"
    />
    <UPageGrid>
      <UPageCard
        v-for="card in cards"
        :key="card.title"
        v-bind="card"
      >
        <nuxt-img
          v-if="card.image"
          :src="card.image.path"
          :alt="t('projects.screenshotAlt', { title: card.title })"
          width="336"
          height="183"
          format="webp"
          :modifiers="card.image.position ? { position: card.image.position } : undefined"
          class="w-full object-cover"
          loading="lazy"
        />

        <video
          v-else-if="card.video"
          :src="card.video.path"
          class="w-full object-cover"
          playsinline
          muted
          autoplay
          loop
          aria-hidden="true"
        />
      </UPageCard>
    </UPageGrid>
  </UContainer>
</template>

<script setup lang="ts">
const { t } = useI18n()

const cards = computed(() => [
  {
    title: 'Plug Go',
    description: t('projects.plugGo'),
    icon: 'i-lucide-swatch-book',
    to: 'https://www.linkedin.com/feed/update/urn:li:activity:7404319833536049152/',
    target: '_blank',
    class: 'hover:bg-elevated',
    image: {
      path: '/pluggo.webp',
      position: 'top'
    },
    orientation: 'vertical' as const
  },
  {
    title: 'Open Stock',
    description: t('projects.openStock'),
    icon: 'i-lucide-swatch-book',
    to: 'https://open-stock.netlify.app/',
    target: '_blank',
    class: 'hover:bg-elevated',
    image: {
      path: '/openstock.png',
    },
    orientation: 'vertical' as const
  },
  {
    title: 'MVP Rick and Morty',
    description: t('projects.rickAndMorty'),
    icon: 'i-lucide-swatch-book',
    to: 'https://rickandmortymvp.netlify.app/',
    target: '_blank',
    class: 'hover:bg-elevated',
    video: {
      path: '/mvp-rick-and-morty.mp4'
    },
    orientation: 'vertical' as const
  },
  {
    title: 'Cards Marketplace',
    description: t('projects.cardsMarketplace'),
    icon: 'i-lucide-swatch-book',
    to: 'https://github.com/1Patricio/cards-marketplace',
    target: '_blank',
    class: 'hover:bg-elevated',
    video: {
      path: '/cards-marketplace.mp4'
    },
    orientation: 'vertical' as const
  },
])
</script>
