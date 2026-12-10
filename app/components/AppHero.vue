<template>
  <UPageHero
    :title="t('hero.title')"
    orientation="horizontal"
    :links="[{ label: t('hero.contact'), to: 'https://wa.me/5548991509084', target: '_blank', icon: 'ic:baseline-whatsapp' }]"
    :ui="{
      container: 'lg:pb-16'
    }"
  >
    <template #description>
      <p>
        {{ t('hero.p1') }}
      </p>

      <p class="mt-3">
        {{ t('hero.p2') }}
      </p>

      <p class="mt-3">
        {{ t('hero.p3') }}
      </p>
    </template>
    <nuxt-img
      src="/me.jpg"
      alt="Anderson Patricio"
      width="576"
      height="720"
      fetchpriority="high"
      format="webp"
      class="rounded-lg shadow-2xl ring ring-default w-full max-w-xs md:max-w-sm lg:max-w-md"
    />
  </UPageHero>
</template>

<script setup lang="ts">
const { t } = useI18n()
</script>
