<template>
  <div class="min-h-screen pt-24">
    <div class="container mx-auto px-4 py-12 max-w-4xl">
      <h1 class="text-4xl md:text-6xl font-bold text-gray-900 dark:text-gray-100 mb-8 animate-slide-up">About</h1>
      
      <div class="mb-12 animate-fade-in">
        <p class="text-xl text-gray-700 dark:text-gray-300 mb-4">
          Currently working at <span class="font-semibold text-gray-900 dark:text-gray-100">Revolut</span>.
        </p>
        <p class="text-xl text-gray-700 dark:text-gray-300">
          Based in <span class="font-semibold text-gray-900 dark:text-gray-100">Madrid, Spain</span>.
        </p>
      </div>
      
      <!-- Skills Section -->
      <section class="mb-16 animate-slide-up">
        <h2 class="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8 relative inline-block">
          <span class="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">TOP-NOTCH</span> Skills
        </h2>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div v-for="(skill, index) in skills" :key="index" class="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
            <p class="text-gray-900 dark:text-gray-100 font-medium">{{ skill }}</p>
          </div>
        </div>
      </section>
      
      <!-- Experience Section -->
      <section class="mb-16 animate-slide-up">
        <h2 class="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8">Experience</h2>
        
        <div class="space-y-6">
          <div v-for="(exp, index) in experience" :key="index" class="border-l-4 border-gray-200 dark:border-gray-700 pl-6 py-2 hover:border-gray-400 dark:hover:border-gray-500 transition-colors">
            <h3 class="text-xl font-semibold text-gray-900 dark:text-gray-100">{{ exp.role }}</h3>
            <p class="text-gray-700 dark:text-gray-300 font-medium">{{ exp.company }}</p>
            <p class="text-gray-500 dark:text-gray-400">{{ exp.period }}</p>
          </div>
        </div>
      </section>
      
      <!-- Tutoring & Mentoring Section -->
      <section class="mb-16 animate-slide-up">
        <h2 class="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8">Tutoring & Mentoring Experience</h2>
        
        <div class="space-y-6">
          <div v-for="(mentor, index) in mentoring" :key="index" class="border-l-4 border-purple-200 dark:border-purple-900 pl-6 py-2 hover:border-purple-400 dark:hover:border-purple-600 transition-colors">
            <h3 class="text-xl font-semibold text-gray-900 dark:text-gray-100">{{ mentor.role }}</h3>
            <a v-if="mentor.link" :href="mentor.link" target="_blank" rel="noopener noreferrer" class="text-purple-600 hover:text-purple-800 font-medium underline">
              {{ mentor.company }}
            </a>
            <p v-else class="text-gray-700 dark:text-gray-300 font-medium">{{ mentor.company }}</p>
            <p class="text-gray-500 dark:text-gray-400">{{ mentor.period }}</p>
          </div>
        </div>
      </section>
      
      <!-- Education Section -->
      <section class="mb-16 animate-slide-up">
        <h2 class="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8">Education</h2>
        
        <div class="border-l-4 border-blue-200 dark:border-blue-900 pl-6 py-2">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-gray-100">BS in Design</h3>
          <a href="https://en.design.hse.ru/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-800 font-medium underline">
            HSE ART AND DESIGN SCHOOL
          </a>
          <p class="text-gray-500 dark:text-gray-400">2017 – 2021</p>
        </div>
      </section>
      
      <!-- Get in Touch Section -->
      <div class="mt-16 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 p-8 rounded-2xl animate-scale-in">
        <h2 class="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6">Get in touch</h2>
        
        <div class="flex flex-wrap gap-4">
          <a 
            href="https://framerusercontent.com/assets/tyYXvYBlQHZJ4TCBqXm3HXTCo.pdf" 
            target="_blank" 
            rel="noopener noreferrer"
            class="inline-flex items-center bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-full hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download CV
          </a>
          
          <a 
            href="https://www.instagram.com/darknesswithinher/" 
            target="_blank" 
            rel="noopener noreferrer"
            class="inline-flex items-center border-2 border-gray-300 px-6 py-3 rounded-full hover:bg-white transition-colors"
          >
            Instagram
          </a>
          
          <a 
            href="https://t.me/darknesswithinher" 
            target="_blank" 
            rel="noopener noreferrer"
            class="inline-flex items-center border-2 border-gray-300 px-6 py-3 rounded-full hover:bg-white transition-colors"
          >
            Telegram
          </a>
          
          <a 
            href="https://www.linkedin.com/in/aaryzhenko" 
            target="_blank" 
            rel="noopener noreferrer"
            class="inline-flex items-center border-2 border-gray-300 px-6 py-3 rounded-full hover:bg-white transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const skills = [
  'Visual Design',
  'Branding and Art Direction',
  'Pixel-perfect UI',
  'Design systems',
  'UX Research and Usability Testing',
  'Prototyping',
  'Design strategy',
  'Design management',
  'Mentoring'
];

const experience = [
  {
    company: 'Revolut',
    role: 'Product designer',
    period: '2025 – Present'
  },
  {
    company: 'Boksi',
    role: 'Product designer',
    period: '2024 – 2025'
  },
  {
    company: 'Freska',
    role: 'Product designer',
    period: '2022 – 2023'
  },
  {
    company: 'FYVE',
    role: 'Product Designer',
    period: '2020 – 2022'
  },
  {
    company: 'Local Kitchen',
    role: 'UI/UX Designer',
    period: '2019 – 2020'
  },
  {
    company: '15:03 Studio',
    role: 'Graphic & Web Designer',
    period: '2019'
  },
  {
    company: 'Individual entrepreneur',
    role: 'Graphic & Web Designer',
    period: '2017 – 2019'
  }
];

const mentoring = [
  {
    role: 'Design Mentor',
    company: 'ADPList',
    period: '2024 – Present',
    link: 'https://adplist.org/mentors/anna-ryzhenko'
  },
  {
    role: 'Students\' Mentor',
    company: 'HSE ART AND DESIGN SCHOOL',
    period: '2021 – 2024',
    link: 'https://en.design.hse.ru/'
  }
];
</script>
