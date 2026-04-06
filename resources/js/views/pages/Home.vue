<template>
  <section class="home text-center py-10 px-4">
    <img src="/images/logo saleniet.png" alt="Services Saleniet Logo" class="mx-auto mb-6 logo" />
    
    <h1 class="text-3xl font-bold mb-3">{{ $t('home.title') }}</h1>
    <p class="text-lg text-gray-700 mb-6">{{ $t('home.subtitle') }}</p>

    <router-link to="/contact" class="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition">
      {{ $t('home.cta') }}
    </router-link>
  </section>
</template>

<style scoped>
.logo {
  max-width: 180px;
  height: auto;
}
</style>


<script setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>

