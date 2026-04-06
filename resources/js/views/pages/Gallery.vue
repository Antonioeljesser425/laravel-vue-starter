<template>
<section class="bg-gray-50 min-h-screen py-16">

<div class="max-w-7xl mx-auto px-6">

<!-- HEADER -->
<div class="text-center mb-14">
<h1 class="text-5xl font-extrabold text-gray-900 mb-4">
Gallery
</h1>

<p class="text-gray-500 text-lg">
Real projects completed across Montreal.
</p>
</div>

<!-- CATEGORY FILTER -->
<div class="flex flex-wrap justify-center gap-4 mb-10">

<button
v-for="cat in categories"
:key="cat.key"
@click="activeCategory = cat.key"
class="px-4 py-2 rounded border"
:class="activeCategory === cat.key
? 'bg-black text-white'
: 'bg-white text-gray-700'"
>
{{ cat.key }}
</button>

</div>

<!-- GRID -->
<div style="display:grid; grid-template-columns:repeat(6,1fr); gap:12px;">
    
    <!-- LIGHTBOX -->
<div
  v-if="lightbox"
  @click="closeLightbox"
  style="
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.9);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    padding: 20px;
  "
>
  <img
    v-if="isImage(lightbox)"
    :src="lightbox"
    @click.stop
    style="
      max-width: 95%;
      max-height: 95vh;
      border-radius: 12px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.4);
    "
  />

  <video
    v-else
    :src="lightbox"
    controls
    autoplay
    @click.stop
    style="
      max-width: 95%;
      max-height: 95vh;
      border-radius: 12px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.4);
    "
  ></video>
</div>

  <!-- IMAGES -->
<div
  v-for="(image,index) in filteredImages"
  :key="index"
>
  <img
    :src="image"
    @click="openImage(image)"
    style="width:100%; aspect-ratio:1/1; object-fit:cover; border-radius:8px; cursor:pointer;"
  />
</div>

 <!-- VIDEOS -->
<div
  v-for="(video,index) in filteredVideos"
  :key="'vid'+index"
>
  <video
    :src="video"
    controls
    @click="openVideo(video)"
    style="width:100%; aspect-ratio:1/1; object-fit:cover; border-radius:8px; cursor:pointer;"
  ></video>
</div>

</div>

</div>


</section>
</template>


<script>
export default {
  name: "Gallery",

  data() {
    return {
      activeCategory: "exterior",
      lightbox: null,
      categories: [
        { key: "exterior" },
        { key: "interior" },
        { key: "flooring" },
        { key: "drywall" },
        { key: "landscaping" },
        { key: "beforeafter" },
        { key: "winter" },
        { key: "general" },
        { key: "videos" }
      ],

images: {

exterior: [
"/images/exterior/saleniet2.JPG",
"/images/exterior/saleniet3.JPG",
"/images/exterior/saleniet5.JPG",
"/images/exterior/saleniet6.JPG",
"/images/exterior/saleniet7.JPG",
"/images/exterior/saleniet8.JPG",
"/images/exterior/saleniet9.jpg",
"/images/exterior/saleniet17.JPG",
"/images/exterior/saleniet19.JPG",
"/images/exterior/saleniet22.JPG",
"/images/exterior/saleniet28.JPG",
"/images/exterior/saleniet29.JPG",
"/images/exterior/saleniet36.jpg"
],

interior: [
"/images/interior/saleniet14.JPG",
"/images/interior/saleniet15.JPG",
"/images/interior/saleniet16.JPG",
"/images/interior/saleniet18.JPG",
"/images/interior/saleniet20.JPG",
"/images/interior/saleniet21.JPG",
"/images/interior/saleniet23.JPG",
"/images/interior/saleniet24.JPG",
"/images/interior/saleniet25.JPG",
"/images/interior/saleniet26.JPG",
"/images/interior/saleniet27.JPG",
"/images/interior/saleniet30.JPG",
"/images/interior/saleniet55.jpg"

],

flooring: [
"/images/flooring/saleniet39.jpg",
"/images/flooring/saleniet40.jpg",
"/images/flooring/saleniet41.jpg",
"/images/flooring/saleniet42.jpg",
"/images/flooring/saleniet56.jpg",
"/images/flooring/saleniet63.jpg",
"/images/flooring/saleniet64.jpg",
"/images/flooring/saleniet65.jpg",
"/images/flooring/saleniet66.jpg",
"/images/flooring/saleniet67.jpg",
"/images/flooring/saleniet68.jpg"
],

drywall: [
"/images/drywall/saleniet37.jpg",
"/images/drywall/saleniet43.jpg",
"/images/drywall/saleniet44.jpg",
"/images/drywall/saleniet45.jpg",
"/images/drywall/saleniet46.jpg",
"/images/drywall/saleniet48.jpg",
"/images/drywall/saleniet49.jpg",
"/images/drywall/saleniet50.jpg",
"/images/drywall/saleniet62.jpg"

],

landscaping: [
"/images/landscaping/saleniet1.JPG",
"/images/landscaping/saleniet10.jpg",
"/images/landscaping/saleniet11.jpg",
"/images/landscaping/saleniet38.jpg",
"/images/landscaping/saleniet47.jpg",
"/images/landscaping/saleniet52.jpg",
"/images/landscaping/saleniet53.jpg",
"/images/landscaping/saleniet54.jpg",
"/images/landscaping/saleniet57.jpg",
"/images/landscaping/saleniet58.jpg",
"/images/landscaping/saleniet59.jpg",
"/images/landscaping/saleniet60.jpg",
"/images/landscaping/saleniet61.jpg"
],

beforeafter: [
"/images/beforeafter/saleniet69.jpg",
"/images/beforeafter/saleniet69.png",
"/images/beforeafter/saleniet70.jpg",
"/images/beforeafter/saleniet71.jpg"
],

winter: [
"/images/winter/saleniet13.jpg",
"/images/winter/saleniet33.jpg",
"/images/winter/saleniet34.jpg",
"/images/winter/saleniet35.jpg",
"/images/winter/saleniet85.png",
],

general: [
"/images/general/saleniet72.jpg",
"/images/general/saleniet73.jpg",
"/images/general/saleniet74.jpg",
"/images/general/saleniet75.jpg",
"/images/general/saleniet76.jpg",
"/images/general/saleniet77.jpg",
"/images/general/saleniet78.jpg",
"/images/general/saleniet79.jpg",
"/images/general/saleniet80.jpg",
"/images/general/saleniet81.jpg",
"/images/general/saleniet82.jpg",
"/images/general/saleniet83.jpg",
"/images/general/saleniet84.jpg"
]

},

videos: {
videos: [
"/images/videos/saleniet4.MP4",
"/images/videos/13.mp4"
]

}

}

},


computed: {
    filteredImages() {
      return this.images[this.activeCategory] || [];
    },
    filteredVideos() {
      return this.activeCategory === "videos" ? this.videos.videos : [];
    }
  },

  methods: {
    openImage(image) {
      this.lightbox = image;
    },
    openVideo(video) {
      this.lightbox = video;
    },
    closeLightbox() {
      this.lightbox = null;
    },
    isImage(file) {
      return /\.(jpg|jpeg|png|gif|webp)$/i.test(file);
    }
  }
};
</script>

<style scoped>

</style>