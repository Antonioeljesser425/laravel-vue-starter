<template>
	<header>
		<nav>
		    
			<div class="brand">
			<img src="/images/logo saleniet.png" alt = "Services Saleniet Inc. Logo" class = "logo"/>
				<router-link to="/">Services Saleniet INC.</router-link>
			</div>
			<ul>
				<li><router-link to="/">{{ $t('menu.home') }}</router-link></li>
                <li><router-link to="/about">{{ $t('menu.about') }}</router-link></li>
				<li><router-link to="/gallery" class="block px-4 py-2 hover:bg-gray-100">{{ $t('menu.gallery') }}</router-link></li>
				<li><router-link to="/testimonials" class="block px-4 py-2 hover:bg-gray-100">{{ $t('menu.testimonials') }}</router-link></li>
                <li><router-link to="/services">{{ $t('menu.services') }}</router-link></li>
                <li><router-link to="/contact">{{ $t('menu.contact') }}</router-link></li>
                <li><router-link to="/help">{{ $t('menu.help') }}</router-link></li>
				

			</ul>
			
		</nav>
	</header>
</template>

<style>
.logo {
  height: 170px;
  margin-right: 10px;
}
.brand {
  display: flex;
  align-items: center;
}
</style>