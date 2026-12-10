<template>
  <USelectMenu
    :model-value="locale"
    :items="languages"
    value-key="value"
    :search-input="false"
    :aria-label="t('nav.language')"
    size="sm"
    variant="outline"
    @update:model-value="changeLocale"
  >
    <template #leading>
      <span class="size-5 text-center">{{ currentLanguage?.flag }}</span>
    </template>

    <template #item-leading="{ item }">
      <span class="size-5 text-center">{{ item.flag }}</span>
    </template>
  </USelectMenu>
</template>

<script setup lang="ts">
const { locale, setLocale, t } = useI18n()

type LocaleCode = typeof locale.value

// Order shown in the language selector
const languages: { label: string, value: LocaleCode, flag: string }[] = [
  { label: 'English', value: 'en', flag: '🇺🇸' },
  { label: 'Português', value: 'pt', flag: '🇧🇷' },
  { label: 'Italiano', value: 'it', flag: '🇮🇹' }
]

const currentLanguage = computed(() => languages.find(language => language.value === locale.value))

function changeLocale(code: LocaleCode) {
  setLocale(code)
}
</script>
