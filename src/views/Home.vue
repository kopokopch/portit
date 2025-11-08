<template>
  <div class="min-h-screen pt-24">
    <!-- Hero Section -->
    <div class="container mx-auto px-4 py-12 md:py-16">
      <div class="max-w-6xl mx-auto animate-fade-in">
        <h1 class="text-4xl md:text-6xl font-bold text-gray-900 dark:text-gray-100 mb-4 leading-tight animate-slide-up">
          Hey! I'm <span class="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 bg-clip-text text-transparent">Anna</span><br />
          design mentor
        </h1>
        
        <div class="flex items-center gap-6 mb-12 text-sm text-gray-600 dark:text-gray-400">
          <span class="font-medium">Selected Works</span>
          <span class="text-xs">(2017-2024)</span>
        </div>
        
        <div class="flex flex-col sm:flex-row gap-4">
          <a 
            href="https://calendly.com/annaryzhenko/45-minutes-meeting" 
            target="_blank" 
            rel="noopener noreferrer"
            class="group flex items-center justify-center space-x-2 bg-black dark:bg-white text-white dark:text-black px-8 py-4 rounded-full hover:bg-gray-800 dark:hover:bg-gray-200 transition-all duration-300 text-lg font-medium shadow-lg hover:shadow-xl animate-scale-in"
          >
            <span>Get in touch</span>
            <span class="text-sm opacity-70">Don't be shy</span>
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
    
    <!-- Projects Grid Section -->
    <div class="container mx-auto px-4 pb-16">
      <div class="max-w-6xl mx-auto">
        <!-- Grid with varied sizes -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <div v-for="(work, index) in allWorks" :key="index" 
               class="group relative overflow-hidden rounded-2xl bg-gray-900 hover:scale-[1.02] transition-all duration-300 cursor-pointer"
               :class="getGridClass(index)">
            <router-link :to="work.path" class="block">
              <!-- Project Image -->
              <div class="aspect-[4/3] overflow-hidden">
                <img :src="work.image" :alt="work.title" class="w-full h-full object-cover" loading="lazy" />
              </div>
              
              <!-- Project Info Overlay -->
              <div class="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <h3 class="text-white font-semibold text-lg mb-1">{{ work.title }}</h3>
                <p class="text-gray-300 text-sm">{{ work.role }}</p>
              </div>
              
              <!-- Project label on hover -->
              <div class="absolute top-4 right-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                View project →
              </div>
            </router-link>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Experience Section -->
    <div class="py-16">
      <div class="container mx-auto px-4">
        <h2 class="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-8">Experience</h2>
        
        <div class="max-w-3xl">
          <div v-for="(exp, index) in experience" :key="index" class="mb-12 last:mb-0">
            <div class="flex flex-col md:flex-row md:items-start">
              <div class="md:w-1/4 mb-4 md:mb-0">
                <p class="text-gray-500 dark:text-gray-400">{{ exp.period }}</p>
              </div>
              <div class="md:w-3/4">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-gray-100">{{ exp.company }}</h3>
                <p class="text-gray-600 dark:text-gray-400 mb-2">{{ exp.role }}</p>
                <p class="text-gray-600 dark:text-gray-400">{{ exp.description }}</p>
              </div>
            </div>
          </div>
        </div>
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
const allWorks = [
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

const getGridClass = (index: number) => {
  // Create varied grid item sizes for visual interest
  if (index % 5 === 0) return 'md:col-span-2'; // Double width
  return '';
};

const experience = [
  {
    company: 'Revolut',
    role: 'Senior Product Designer',
    period: '2022 - Present',
    description: 'Leading design for key product features and maintaining design system consistency across platforms.'
  },
  {
    company: 'Boksi',
    role: 'Product Designer',
    period: '2020 - 2022',
    description: 'Designed and shipped multiple features for the influencer marketing platform.'
  },
  {
    company: 'Freelance',
    role: 'UX/UI Designer',
    period: '2017 - 2020',
    description: 'Worked with various startups and companies to design digital products and websites.'
  },
];
</script>
