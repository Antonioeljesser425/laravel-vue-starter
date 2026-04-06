
// Page Components
import Home from './views/pages/Home.vue'
import About from './views/pages/About.vue'
import Contact from './views/pages/Contact.vue'
import Help from './views/pages/Help.vue'
import Services from'./views/pages/Services.vue'
import ServiceDetails from './views/pages/ServiceDetails.vue' // New Componet 
import Gallery from './views/pages/Gallery.vue' // New Componet 
import Testimonials from './views/pages/Testimonials.vue'


const router = [
  { path: '/', name: 'home', component: Home },
  { path: '/about', name: 'about', component: About },
  { path: '/contact', name: 'contact', component: Contact },
  { path: '/help', name: 'help', component: Help },
  { path: '/Services', name: 'Services', component:Services },
  { path: '/Services/:id', name: 'Service-detail', component:ServiceDetails }, // Dinamico 
  { path: '/gallery', name: 'Gallery', component:Gallery},
  { path: '/testimonials', name: 'testimonials', component: Testimonials }

]



export default router

