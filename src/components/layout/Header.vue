<template>
  <header class="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
    <div class="container mx-auto px-4 py-4 flex justify-between items-center">
      <router-link to="/" class="text-xl font-bold text-gray-900 dark:text-gray-100 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
        Anna Ryzhenko
      </router-link>
      
      <nav class="hidden md:flex items-center space-x-8">
        <router-link 
          v-for="item in navItems" 
          :key="item.path" 
          :to="item.path"
          class="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 transition-colors font-medium"
          active-class="text-gray-900 dark:text-gray-100 font-semibold"
        >
          {{ item.name }}
        </router-link>
        <ThemeToggle />
      </nav>
      
      <a 
        href="https://calendly.com/annaryzhenko/45-minutes-meeting" 
        target="_blank" 
        rel="noopener noreferrer"
        class="hidden md:flex items-center space-x-2 bg-black dark:bg-white text-white dark:text-black px-6 py-2 rounded-full hover:bg-gray-800 dark:hover:bg-gray-200 transition-all duration-300 group"
      >
        <span>Get in touch</span>
        <span class="text-xs opacity-70">Don't be shy</span>
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </a>
      
      <!-- Mobile menu button -->
      <button 
        class="md:hidden text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100"
        @click="isMobileMenuOpen = !isMobileMenuOpen"
      >
        <svg v-if="!isMobileMenuOpen" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />
        </svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
    
    <!-- Mobile menu -->
    <div 
      v-if="isMobileMenuOpen" 
      class="md:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 py-4 px-4"
    >
      <nav class="flex flex-col space-y-4">
        <router-link 
          v-for="item in navItems" 
          :key="`mobile-${item.path}`" 
          :to="item.path"
          class="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 transition-colors py-2"
          active-class="text-gray-900 dark:text-gray-100 font-semibold"
          @click="isMobileMenuOpen = false"
        >
          {{ item.name }}
        </router-link>
        <ThemeToggle class="py-2" />
        <a 
          href="https://calendly.com/annaryzhenko/45-minutes-meeting" 
          target="_blank" 
          rel="noopener noreferrer"
          class="flex items-center justify-center space-x-2 bg-black dark:bg-white text-white dark:text-black px-4 py-2 rounded-full hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors mt-2"
        >
          <span>Get in touch</span>
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </a>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import ThemeToggle from '../ui/ThemeToggle.vue';

const isMobileMenuOpen = ref(false);

const navItems = [
  { name: 'Works', path: '/works' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];
</script>
