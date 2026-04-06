<template>
  <div class="services-section">
    <h2>{{ t('services.title') }}</h2>
    <div class="services-grid">
      <div
        v-for="service in services"
        :key="service.title"
        class="service-card"
        @click="selectedService = service"
      >
        <img :src="service.icon" :alt="t(service.title)" />
        <h3>{{ t(service.title) }}</h3>
        <p>{{ t(service.description) }}</p>
      </div>
    </div>

    <!-- Modal con información completa -->
    <transition name="slide-fade">
      <div v-if="selectedService" class="modal-overlay" @click.self="selectedService = null">
        <div class="modal-content">
          <img :src="selectedService.icon" :alt="t(selectedService.title)" />
          <h3>{{ t(selectedService.title) }}</h3>
          <p>{{ t(selectedService.description) }}</p>

          <ul>
            <li v-for="feature in selectedService.features" :key="feature">
              {{ t(feature) }}
            </li>
          </ul>
          <p><strong>{{ t('services.duration') }}:</strong> {{ t(selectedService.duration) }}</p>
          <p><strong>{{ t('services.price') }}:</strong> {{ t(selectedService.price) }}</p>

          <button class="close-button" @click="selectedService = null">Close</button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import { useI18n } from 'vue-i18n';
import { ref } from 'vue';

export default {
  setup() {
    const { t } = useI18n();
    const selectedService = ref(null);
    const services = [
      {
        icon: './images/Interior Painting.png',
        title: 'services.items.interior.title',
        description: 'services.items.interior.description',
        features: [
          'services.items.interior.features.0',
          'services.items.interior.features.1'
        ],
        duration: 'services.items.interior.duration',
        price: 'services.items.interior.price'
      },
      {
        icon: './images/Exterior Painting.png',
        title: 'services.items.exterior.title',
        description: 'services.items.exterior.description',
        features: [
          'services.items.exterior.features.0',
          'services.items.exterior.features.1'
        ],
        duration: 'services.items.exterior.duration',
        price: 'services.items.exterior.price'
      },
      {
        icon: './images/Cabinet Painting.png',
        title: 'services.items.cabinets.title',
        description: 'services.items.cabinets.description',
        features: [
          'services.items.cabinets.features.0',
          'services.items.cabinets.features.1'
        ],
        duration: 'services.items.cabinets.duration',
        price: 'services.items.cabinets.price'
      },
      {
        icon: './images/Residential Cleaning.png',
        title: 'services.items.cleaning.title',
        description: 'services.items.cleaning.description',
        features: [
          'services.items.cleaning.features.0',
          'services.items.cleaning.features.1'
        ],
        duration: 'services.items.cleaning.duration',
        price: 'services.items.cleaning.price'
      },

      {
        icon: './images/Pressure Washing.png',
        title: 'services.items.pressure.title',
        description: 'services.items.pressure.description',
        features: [
          'services.items.pressure.features.0',
          'services.items.pressure.features.1'
        ],
        duration: 'services.items.pressure.duration',
        price: 'services.items.pressure.price'
      },

      {
        icon: './images/Exterior Remodeling.png',
        title: 'services.items.remodeling.title',
        description: 'services.items.remodeling.description',
        features: [
          'services.items.remodeling.features.0',
          'services.items.remodeling.features.1'
        ],
        duration: 'services.items.remodeling.duration',
        price: 'services.items.remodeling.price'
      },

      {
        icon: './images/Landscaping.png',
        title: 'services.items.landscaping.title',
        description: 'services.items.landscaping.description',
        features: [
          'services.items.landscaping.features.0',
          'services.items.landscaping.features.1'
        ],
        duration: 'services.items.landscaping.duration',
        price: 'services.items.landscaping.price'
      },

      {
        icon: './images/drywall-repair.png',
        title: 'services.items.drywall.title',
        description: 'services.items.drywall.description',
        features: [
          'services.items.drywall.features.0',
          'services.items.drywall.features.1',
          'services.items.drywall.features.2'
        ],
        duration: 'services.items.drywall.duration',
        price: 'services.items.drywall.price'
      },

      {
        icon: './images/wallpaper-installation.png',
        title: 'services.items.wallpaper.title',
        description: 'services.items.wallpaper.description',
        features: [
          'services.items.wallpaper.features.0',
          'services.items.wallpaper.features.1',
          'services.items.wallpaper.features.2'
        ],
        duration: 'services.items.wallpaper.duration',
        price: 'services.items.wallpaper.price'
      },

       {
        icon: './images/commercial-cleaning.png',
        title: 'services.items.commercial.title',
        description: 'services.items.commercial.description',
        features: [
          'services.items.commercial.features.0',
          'services.items.commercial.features.1',
          'services.items.commercial.features.2'
        ],
        duration: 'services.items.commercial.duration',
        price: 'services.items.commercial.price'
      },

       {
        icon: './images/floor-polishing.png',
        title: 'services.items.floor.title',
        description: 'services.items.floor.description',
        features: [
          'services.items.floor.features.0',
          'services.items.floor.features.1',
          'services.items.floor.features.2'
        ],
        duration: 'services.items.floor.duration',
        price: 'services.items.floor.price'
      },

       {
        icon: './images/gutter-cleaning..png',
        title: 'services.items.gutter.title',
        description: 'services.items.gutter.description',
        features: [
          'services.items.gutter.features.0',
          'services.items.gutter.features.1',
          'services.items.gutter.features.2'
        ],
        duration: 'services.items.gutter.duration',
        price: 'services.items.gutter.price'
      },

       {
        icon: './images/window-cleaning.png',
        title: 'services.items.windows.title',
        description: 'services.items.windows.description',
        features: [
          'services.items.windows.features.0',
          'services.items.windows.features.1',
          'services.items.windows.features.2'
        ],
        duration: 'services.items.windows.duration',
        price: 'services.items.windows.price'
      },

       {
        icon: './images/roof-cleaning.png',
        title: 'services.items.roof.title',
        description: 'services.items.roof.description',
        features: [
          'services.items.roof.features.0',
          'services.items.roof.features.1',
          'services.items.roof.features.2'
        ],
        duration: 'services.items.roof.duration',
        price: 'services.items.roof.price'
      },

       {
        icon: './images/deck-fence-painting.png',
        title: 'services.items.deck.title',
        description: 'services.items.deck.description',
        features: [
          'services.items.deck.features.0',
          'services.items.deck.features.1',
          'services.items.deck.features.2'
        ],
        duration: 'services.items.deck.duration',
        price: 'services.items.deck.price'
      },

       {
        icon: './images/garage-floor-coating.png',
        title: 'services.items.garage.title',
        description: 'services.items.garage.description',
        features: [
          'services.items.garage.features.0',
          'services.items.garage.features.1',
          'services.items.garage.features.2'
        ],
        duration: 'services.items.garage.duration',
        price: 'services.items.garage.price'
      },

       {
        icon: './images/tile-grout-cleaning.png',
        title: 'services.items.tile.title',
        description: 'services.items.tile.description',
        features: [
          'services.items.tile.features.0',
          'services.items.tile.features.1',
          'services.items.tile.features.2'
        ],
        duration: 'services.items.tile.duration',
        price: 'services.items.tile.price'
      },

       {
        icon: './images/move-cleaning.png',
        title: 'services.items.move.title',
        description: 'services.items.move.description',
        features: [
          'services.items.move.features.0',
          'services.items.move.features.1',
          'services.items.move.features.2'
        ],
        duration: 'services.items.move.duration',
        price: 'services.items.move.price'
      },

       {
        icon: './images/carpet-cleaning.png',
        title: 'services.items.carpets.title',
        description: 'services.items.carpets.description',
        features: [
          'services.items.carpets.features.0',
          'services.items.carpets.features.1',
          'services.items.carpets.features.2'
        ],
        duration: 'services.items.carpets.duration',
        price: 'services.items.carpets.price'
      },

       {
        icon: './images/post-construction.png',
        title: 'services.items.postconstruction.title',
        description: 'services.items.postconstruction.description',
        features: [
          'services.items.postconstruction.features.0',
          'services.items.postconstruction.features.1',
          'services.items.postconstruction.features.2'
        ],
        duration: 'services.items.postconstruction.duration',
        price: 'services.items.postconstruction.price'
      }

    ];
    return { services, selectedService, t };
  }
};
</script>

<style scoped>
.services-section {
  padding: 40px;
  text-align: center;
 
  /* Transición de entrada/salida */

.fade-zoom-enter-active, .fade-zoom-leave-active {
  transition: all 0.3s ease;
}
  .fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.4s ease;
}

.slide-fade-enter-from {
  opacity: 0;
  transform: translateY(40px);
}

.slide-fade-leave-to {
  opacity: 0;
  transform: translateY(40px);
}


}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 24px;
}
.service-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;
  border: 1px solid #f0f0f0;
}

.service-card:hover {
  transform: scale(1.03);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  border-color: #ccc;
}

.service-card img {
  height: 60px;
  margin-bottom: 12px;
}
.service-details {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
  transition: opacity 0.3s ease;
}

.service-details > div {
  background: white;
  padding: 2rem;
  border-radius: 1rem;
  width: 90%;
  max-width: 500px;
  text-align: center;
}

.service-details img {
  max-width: 120px;
  height: auto;
  margin-bottom: 1rem;
  border-radius: 8px;
  transition: transform 0.3s ease;
}

.service-details img:hover {
  transform: scale(1.05);
}

.service-card {
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease, background-color 0.3s ease;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.service-card:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  background-color: #f3f4f6; /* Un gris muy claro */
}
.service-card img {
  height: 60px;
  margin-bottom: 12px;
  transition: transform 0.3s ease;
}

.service-card:hover img {
  transform: scale(1.1);
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 400px;
  width: 90%;
  text-align: center;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
}

.modal-content img {
  max-width: 100%;
  height: auto;
  max-height: 120px;
  margin-bottom: 1rem;
  object-fit: contain;
  display: block;
  margin-left: auto;
  margin-right: auto;
  background: #fff;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 0 25px rgba(0, 0, 0, 0.2);
  max-width: 400px;
  width: 90%;
  text-align: center;
  position: relative;
  
}

.modal-content ul {
  text-align: left;
  margin-top: 1rem;
  padding-left: 20px;
}
.modal-content li {
  margin-bottom: 0.5rem;
}

.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5); /* oscurece el fondo */
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}


.modal-content img {
  background-color: white;
  border-radius: 12px;
  padding: 8px;
  height: 80px;
  margin-bottom: 1rem;
  object-fit: contain;
}

.close-button {
  margin-top: 16px;
  background-color: #e74c3c;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
.close-button:hover {
  background-color: #c0392b;
}

@keyframes scaleIn {
  from {
    transform: scale(0.95);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
</style>
