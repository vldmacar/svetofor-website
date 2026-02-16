<template>
  <div class="card overflow-hidden">
    <div class="h-48 overflow-hidden bg-gray-200">
      <img 
        :src="store.image" 
        :alt="store.name"
        class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
      />
    </div>
    <div class="p-6">
      <h3 class="font-semibold text-xl text-svetofor-dark mb-2">{{ store.name }}</h3>
      <div class="flex items-start text-gray-600 mb-3">
        <svg class="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
        </svg>
        <span>{{ store.address }}</span>
      </div>
      <div v-if="store.phone" class="flex items-center text-svetofor-primary">
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
        </svg>
        <a :href="`tel:${store.phone}`">{{ store.phone }}</a>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  store: {
    type: Object,
    required: true
  }
})
</script>
