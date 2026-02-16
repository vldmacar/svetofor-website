<template>
  <header class="sticky top-0 z-50 bg-white shadow-md">
    <!-- Top bar -->
    <div class="bg-svetofor-dark text-white py-2">
      <div class="container-custom">
        <div class="flex justify-between items-center text-sm">
          <div class="hidden md:flex gap-6">
            <a href="tel:+381..." class="hover:text-svetofor-secondary transition-colors">
              📞 Контакт центар
            </a>
            <a href="#" class="hover:text-svetofor-secondary transition-colors">
              📍 Пронађи продавницу
            </a>
          </div>
          <div class="flex gap-4 ml-auto">
            <a href="#" class="hover:text-svetofor-secondary transition-colors">Каријера</a>
            <a href="#" class="hover:text-svetofor-secondary transition-colors">О нама</a>
          </div>
        </div>
      </div>
    </div>

    <!-- Main navigation -->
    <nav class="py-4">
      <div class="container-custom">
        <div class="flex items-center justify-between">
          <!-- Logo -->
          <NuxtLink to="/" class="flex items-center gap-2">
            <div class="w-64 lg:w-72">
              <img src="/images/svetofor-logo.svg" alt="Светофор" class="w-full h-auto" />
            </div>
          </NuxtLink>

          <!-- Desktop Navigation -->
          <div class="hidden lg:flex items-center gap-8">
            <NuxtLink 
              v-for="item in navigation" 
              :key="item.path"
              :to="item.path"
              class="text-svetofor-gray-700 hover:text-svetofor-primary font-medium transition-colors duration-200"
            >
              {{ item.name }}
            </NuxtLink>
          </div>

          <!-- Mobile menu button -->
          <button 
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="lg:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path 
                stroke-linecap="round" 
                stroke-linejoin="round" 
                stroke-width="2" 
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        <!-- Mobile Navigation -->
        <Transition name="slide-fade">
          <div v-if="mobileMenuOpen" class="lg:hidden mt-4 pb-4 border-t pt-4">
            <div class="flex flex-col gap-4">
              <NuxtLink 
                v-for="item in navigation" 
                :key="item.path"
                :to="item.path"
                class="text-svetofor-gray-700 hover:text-svetofor-primary font-medium transition-colors duration-200 py-2"
                @click="mobileMenuOpen = false"
              >
                {{ item.name }}
              </NuxtLink>
            </div>
          </div>
        </Transition>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { ref } from 'vue'

const mobileMenuOpen = ref(false)

const navigation = [
  { name: 'Почетна', path: '/' },
  { name: 'О нама', path: '/o-nama' },
  { name: 'Изнајмљивање простора', path: '/uslovi-iznajmljivanja' },
  { name: 'Добављачи', path: '/dobavljaci' },
  { name: 'Каријера', path: '/posao' },
  { name: 'Контакт', path: '/kontakt' },
]
</script>

<style scoped>
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.3s ease;
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateY(-10px);
  opacity: 0;
}
</style>
