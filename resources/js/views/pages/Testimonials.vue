<template>

<section class="bg-gray-50 py-20">

<div class="max-w-7xl mx-auto px-6">

<!-- TITLE -->

<div class="text-center mb-16">

<h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
{{ $t('testimonials.title') }}
</h1>

<p class="text-gray-500 text-lg">
{{ $t('testimonials.subtitle') }}
</p>

</div>



<!-- GRID -->

<div class="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-8 overflow-x-auto md:overflow-visible snap-x">

<div
v-for="(testimonial,index) in $tm('testimonials.items')"
:key="index"
class="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl transition duration-300 transform hover:-translate-y-1 min-w-[300px] snap-center"
>

<!-- STARS -->

<div class="flex text-yellow-400 mb-4">

<span v-for="n in 5" :key="n">★</span>

</div>

<!-- TEXT -->

<p class="text-gray-600 italic mb-6 leading-relaxed text-sm" >
"{{ testimonial.text }}"
</p>

<!-- CLIENT -->

<div class="flex items-center gap-4">

<!-- Avatar -->

<div class="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center text-white font-bold text-lg">
{{ testimonial.name.charAt(0) }}
</div>

<div>

<div class="font-semibold text-gray-900">
{{ testimonial.name }}
</div>

<div class="text-sm text-gray-500">
{{ testimonial.city }}
</div>

</div>

</div>

</div>

</div>

</div>

</section>

</template>

<script>

export default {
name: "Testimonials"
}

</script>