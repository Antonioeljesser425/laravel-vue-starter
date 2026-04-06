<script setup>
import Header from "./Header.vue"
import Footer from "./Footer.vue"
import { useI18n } from "vue-i18n"

const { locale } = useI18n()

function changeLanguage(lang) {
  locale.value = lang
  localStorage.setItem('locale', lang)
}
</script>

<template>
  <Header />
  <div class="language-selector">
    <button @click="changeLanguage('en')">English</button>
    <button @click="changeLanguage('fr')">Français</button>
  </div>

  <main>
    <router-view />
  </main>

  <Footer />
  <template>
  <div>
    <Header />
    <nav>
      <router-link to="/">{{ $t('home.title') }}</router-link>
      <router-link to="/about">{{ $t('about.title') }}</router-link>
      <router-link to="/contact">{{ $t('contact.title') }}</router-link>
      <router-link to="/help">{{ $t('help.title') }}</router-link>
    </nav>
    <router-view />
    <Footer />
  </div>
  <nav class="flex flex-col md:flex-row md:justify-between p-4 bg-gray-100">
    <router-link class="mb-2 md:mb-0" to="/">{{ $t('home.title') }}</router-link>
    <router-link class="mb-2 md:mb-0" to="/about">{{ $t('about.title') }}</router-link>
    <router-link class="mb-2 md:mb-0" to="/contact">{{ $t('contact.title') }}</router-link>
    <router-link to="/help">{{ $t('help.title') }}</router-link>
  </nav>
  <router-view />
</template>

</template>


<style lang="css">
	/* GLOBAL STYLES */
	body {
		font-family: system-ui;
	}
	a,
	a:hover {
		text-decoration: none;
	}
	ul {
		list-style: none;
	}
	/* CUSTOM STYLES */
	header {
		background: rgb(0, 0, 0);
	}
	nav {
		display: flex;
		justify-content: space-between;
		align-items: center;
		width: 1200px;
		height: 70px;
		margin: auto;
	}
	nav h1.brand a {
		font-size: 24pt;
		color: rgb(255, 255, 255);
	}
	nav ul {
		display: flex;
		margin: 0;
	}
	nav ul li a {
		background: #292929;
		color: white;
		padding: 10px 20px;
		margin: 0px 10px;
	}
	nav ul li a:hover,
	nav ul li a.router-link-exact-active {
		color: white;
		border-bottom: 2px solid;
	}

	footer {
		background: #d8d8d8;
		position: absolute;
		bottom: 0;
		width: 100%;
	}

	.main {
		display: flex;
		height: 500px;
		align-items: center;
	}

	footer p {
		margin: 0;
		padding: 10px;
		text-align: center;
	}
	footer span {
		color: red;
	}

	.language-selector {
     margin-left: auto;
     padding: 5px;
     font-size: 14px;
}

.language-selector {
  margin-left: auto;
  padding: 10px;
}
.language-selector button {
  margin: 0 5px;
  padding: 5px 10px;
  cursor: pointer;
}


</style>
