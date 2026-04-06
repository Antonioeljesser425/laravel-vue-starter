// ---------------- IMPORT ALL LIBRARY MODULES ------------------//
import '../css/app.css';
import { createApp } from 'vue';
import { createRouter, createWebHistory } from 'vue-router';


// ---------------- END ALL LIBRARY MODULES --------------------//

// Routes
import routes from './routes';
import i18n from './i18n';
// Main App Component
import App from './views/layouts/App';



// Router instance
const Router = createRouter({
  history: createWebHistory(),
  routes,
})

// Init App
const app = createApp(App);
app.use(Router);
app.use(i18n);
app.mount('#app');



