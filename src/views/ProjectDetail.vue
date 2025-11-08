<template>
  <div class="min-h-screen pt-24">
    <div class="container mx-auto px-4 py-12">
      <div class="max-w-4xl mx-auto">
        <!-- Back button -->
        <router-link 
          to="/works" 
          class="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 mb-8 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Works
        </router-link>
        
        <!-- Project Header -->
        <div class="mb-12 animate-fade-in">
          <h1 class="text-4xl md:text-6xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            {{ project?.title || 'Project' }}
          </h1>
          <div class="flex flex-wrap gap-4 text-gray-600 dark:text-gray-400">
            <span class="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm">{{ project?.role }}</span>
            <span class="text-sm">{{ project?.year }}</span>
          </div>
        </div>
        
        <!-- Project Description -->
        <div class="prose dark:prose-invert max-w-none mb-12 animate-slide-up">
          <p class="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            {{ project?.description }}
          </p>
        </div>
        
        <!-- Project Images -->
        <div class="space-y-8 mb-12">
          <div 
            v-for="(img, i) in (projectImages[projectId] || [])" 
            :key="i"
            class="aspect-video rounded-2xl overflow-hidden animate-fade-in"
            :style="{ animationDelay: `${(i+1) * 0.1}s` }"
          >
            <img :src="img" :alt="project?.title || 'Project image'" class="w-full h-full object-cover" loading="lazy" />
          </div>
          <template v-if="!(projectImages[projectId] && projectImages[projectId].length)">
            <div v-for="n in 3" :key="`ph-`+n" 
                 class="aspect-video bg-gray-100 dark:bg-gray-800 rounded-2xl overflow-hidden animate-fade-in"
                 :style="{ animationDelay: `${n * 0.1}s` }">
              <div class="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-600">
                Project Image {{ n }}
              </div>
            </div>
          </template>
        </div>
        
        <!-- Project Details -->
        <div class="grid md:grid-cols-2 gap-8 mb-12">
          <div>
            <h3 class="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-2 uppercase tracking-wider">Role</h3>
            <p class="text-gray-600 dark:text-gray-400">{{ project?.role }}</p>
          </div>
          <div>
            <h3 class="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-2 uppercase tracking-wider">Year</h3>
            <p class="text-gray-600 dark:text-gray-400">{{ project?.year }}</p>
          </div>
          <div v-if="project?.technologies">
            <h3 class="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-2 uppercase tracking-wider">Technologies</h3>
            <div class="flex flex-wrap gap-2">
              <span v-for="tech in project.technologies" :key="tech" 
                    class="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-sm text-gray-700 dark:text-gray-300">
                {{ tech }}
              </span>
            </div>
          </div>
        </div>
        
        <!-- Next Project -->
        <div class="border-t border-gray-200 dark:border-gray-800 pt-8">
          <router-link 
            to="/works"
            class="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 font-medium transition-colors"
          >
            View all projects
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const projectId = route.params.id as string;

// Local images for each project (first pass, hero repeated)
import imgBoksi from '@/assets/images/projects/images-nWZKhNtfY9ZkxEBAbs56wfkE4bo.jpg'
import imgFreska from '@/assets/images/projects/images-7Sr9iVIaluiWC0eerfqOckZGA.webp'
import imgFyve from '@/assets/images/projects/images-pCkdHpXW5BCvR9aS2gt1bICiALo.webp'
import imgLocalKitchen from '@/assets/images/projects/images-DaaGNr4vZQAEC3z8KNQj4vnU.webp'
import imgCDGUA from '@/assets/images/projects/images-fxtR1OEjUaFkaAAWgAl5D7vao.webp'
import imgInfographics from '@/assets/images/projects/images-mf6iWEzld4DoPIjOLViSjntPyV0.webp'
import imgMDD from '@/assets/images/projects/images-5dbhc1abA7dXhIaJ0irAfoGTCXY.webp'
import imgAmusement from '@/assets/images/projects/images-0pKXRIqwYrKcQd8VuQkXuzViVs.webp'

const projectImages: Record<string, string[]> = {
  boksi: [imgBoksi, imgBoksi, imgBoksi],
  freska: [imgFreska, imgFreska, imgFreska],
  fyve: [imgFyve, imgFyve, imgFyve],
  localkitchen: [imgLocalKitchen, imgLocalKitchen, imgLocalKitchen],
  cdgua: [imgCDGUA, imgCDGUA, imgCDGUA],
  infographics: [imgInfographics, imgInfographics, imgInfographics],
  mdd: [imgMDD, imgMDD, imgMDD],
  amusementpark: [imgAmusement, imgAmusement, imgAmusement],
}

// Project data - in real app this would come from API or store
const projects: Record<string, any> = {
  boksi: {
    title: 'Boksi',
    role: 'Product Design',
    year: '2024-2025',
    description: 'Boksi is the platform that boost sales with influencer marketing and converting user-generated content. Our platform handles the boring stuff so that brands and creators can focus on the fun parts of collaboration.',
    technologies: ['Figma', 'Design System', 'Prototyping']
  },
  freska: {
    title: 'Freska',
    role: 'Product Design',
    year: '2022-2023',
    description: 'A modern food delivery platform focusing on fresh, locally-sourced ingredients and sustainable practices.',
    technologies: ['UI/UX', 'Mobile Design', 'User Research']
  },
  fyve: {
    title: 'FYVE',
    role: 'Product Design',
    year: '2020-2022',
    description: 'Digital fitness platform connecting trainers with clients through innovative virtual training experiences.',
    technologies: ['Product Strategy', 'Visual Design', 'User Testing']
  },
  localkitchen: {
    title: 'Local Kitchen',
    role: 'UX/UI Design',
    year: '2019-2020',
    description: 'Restaurant management system designed to streamline operations and enhance customer experience.',
    technologies: ['Wireframing', 'User Flows', 'Interface Design']
  },
  cdgua: {
    title: 'CDGUA',
    role: 'Product Design',
    year: '2019',
    description: 'E-commerce platform for local artisans and craftspeople to showcase and sell their products.',
    technologies: ['E-commerce UX', 'Visual Design', 'Prototyping']
  },
  infographics: {
    title: 'Pearl of East — Hong Kong Neon',
    role: 'Infographics',
    year: '2018',
    description: 'Visual storytelling project documenting the iconic neon signs of Hong Kong through data visualization.',
    technologies: ['Data Visualization', 'Illustration', 'Storytelling']
  },
  mdd: {
    title: 'Major Depressive Disorder',
    role: 'Website Design',
    year: '2018',
    description: 'Educational website raising awareness about mental health and providing resources for those affected.',
    technologies: ['Web Design', 'Information Architecture', 'Accessibility']
  },
  amusementpark: {
    title: 'Amusement Park',
    role: '3D Modeling',
    year: '2017',
    description: 'Creative 3D visualization project bringing an imaginary amusement park to life.',
    technologies: ['3D Modeling', 'Rendering', 'Creative Direction']
  }
};

const project = computed(() => projects[projectId]);
</script>
