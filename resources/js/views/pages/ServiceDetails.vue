<template>
  <div class="service-detail">
    <h2>{{ $t(`services.${serviceKey}`) }}</h2>
    <img :src="service.icon" :alt="serviceKey" width="100" />
    <p>{{ $t(`services.${serviceKey}_desc`) }}</p>
    <p>{{ $t(`services.${serviceKey}_details`) }}</p>
  </div>
</template>

<script>
import servicesData from '../../data/servicesData.js';

export default {
  data() {
    return {
      serviceKey: this.$route.params.id,
    };
  },
  computed: {
    service() {
      return servicesData[this.serviceKey] || {};
    }
  }
};
</script>
