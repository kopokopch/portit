<template>
  <div class="min-h-screen pt-24">
    <div class="container mx-auto px-4 py-12">
      <h1 class="text-4xl md:text-6xl font-bold text-gray-900 dark:text-gray-100 mb-12 animate-slide-up">Works</h1>
      
      <div class="grid md:grid-cols-2 gap-8">
        <router-link 
          v-for="(work, index) in works" 
          :key="index" 
          :to="work.path"
          class="group block animate-fade-in"
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <div class="aspect-w-16 aspect-h-9 rounded-xl overflow-hidden mb-4 transition-all duration-300 group-hover:scale-105 group-hover:shadow-xl">
            <img :src="work.image" :alt="work.title" class="w-full h-full object-cover" loading="lazy" />
          </div>
          <h2 class="text-2xl font-semibold text-gray-900 dark:text-gray-100 group-hover:underline">{{ work.title }}</h2>
          <p class="text-gray-600 dark:text-gray-400">{{ work.role }}</p>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import imgBoksi from '@/assets/images/projects/images-nWZKhNtfY9ZkxEBAbs56wfkE4bo.jpg'
import imgFreska from '@/assets/images/projects/images-7Sr9iVIaluiWC0eerfqOckZGA.webp'
import imgFyve from '@/assets/images/projects/images-pCkdHpXW5BCvR9aS2gt1bICiALo.webp'
import imgLocalKitchen from '@/assets/images/projects/images-DaaGNr4vZQAEC3z8KNQj4vnU.webp'
import imgCDGUA from '@/assets/images/projects/images-fxtR1OEjUaFkaAAWgAl5D7vao.webp'
import imgInfographics from '@/assets/images/projects/images-mf6iWEzld4DoPIjOLViSjntPyV0.webp'
import imgMDD from '@/assets/images/projects/images-5dbhc1abA7dXhIaJ0irAfoGTCXY.webp'
import imgAmusement from '@/assets/images/projects/images-0pKXRIqwYrKcQd8VuQkXuzViVs.webp'
const works = [
  {
    title: 'Boksi',
    role: 'Product Design',
    path: '/works/boksi',
    image: imgBoksi,
  },
  {
    title: 'Freska',
    role: 'Product Design',
    path: '/works/freska',
    image: imgFreska,
  },
  {
    title: 'FYVE',
    role: 'Product Design',
    path: '/works/fyve',
    image: imgFyve,
  },
  {
    title: 'Local Kitchen',
    role: 'UX/UI Design',
    path: '/works/localkitchen',
    image: imgLocalKitchen,
  },
  {
    title: 'CDGUA',
    role: 'Product Design',
    path: '/works/cdgua',
    image: imgCDGUA,
  },
  {
    title: 'Pearl of East — Hong Kong Neon',
    role: 'Infographics',
    path: '/works/infographics',
    image: imgInfographics,
  },
  {
    title: 'Major Depressive Disorder',
    role: 'Website',
    path: '/works/mdd',
    image: imgMDD,
  },
  {
    title: 'Amusement Park',
    role: '3D Modeling',
    path: '/works/amusementpark',
    image: imgAmusement,
  },
];
</script>
