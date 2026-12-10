<template>
  <UFooter>
    <p class="text-muted text-sm">Copyright © {{ new Date().getFullYear() }}</p>

    <template #right>
      <UButton
        icon="i-lucide-mail"
        color="neutral"
        variant="ghost"
        to="mailto:andersongpatricio@hotmail.com"
        aria-label="Email"
      />
      <UTooltip :text="`Discord: ${discordUser}`">
        <UButton
          icon="i-simple-icons-discord"
          color="neutral"
          variant="ghost"
          :aria-label="t('footer.discordCopy', { user: discordUser })"
          @click="copyDiscordUser"
        />
      </UTooltip>
      <UButton
        icon="ic:baseline-whatsapp"
        color="neutral"
        variant="ghost"
        to="https://wa.me/5548991509084"
        target="_blank"
        aria-label="Whatsapp"
      />
    </template>
  </UFooter>
</template>

<script setup lang="ts">
const { t } = useI18n()
const toast = useToast()

// Discord has no public profile URL by username, so the button copies it
const discordUser = 'anderson_inmeta'

async function copyDiscordUser() {
  try {
    await navigator.clipboard.writeText(discordUser)
    toast.add({ title: t('footer.discordCopied'), description: discordUser, icon: 'i-simple-icons-discord' })
  }
  catch {
    toast.add({ title: 'Discord', description: discordUser, icon: 'i-simple-icons-discord' })
  }
}
</script>
