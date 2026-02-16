<template>
  <div>
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-br from-svetofor-primary via-red-600 to-red-800 text-white overflow-hidden">
      <!-- Background pattern -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute inset-0"
          style="background-image: radial-gradient(circle at 2px 2px, white 1px, transparent 0); background-size: 40px 40px;">
        </div>
      </div>

      <div class="container-custom py-20 md:py-32 relative">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div class="animate-fade-in">
            <h1 class="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Светофор
            </h1>
            <p class="text-xl md:text-2xl mb-8 text-white/90">
              Највећа трговинска компанија са преко 100 продајних објеката широм Србије
            </p>
            <div class="flex flex-col sm:flex-row gap-4">
              <NuxtLink to="/kontakt" class="btn-primary text-center">
                Пронађи продавницу
              </NuxtLink>
              <NuxtLink to="/uslovi-iznajmljivanja"
                class="btn-secondary bg-transparent text-white border-white hover:bg-white hover:text-svetofor-primary text-center">
                Изнајми простор
              </NuxtLink>
            </div>
          </div>

          <div class="hidden lg:block">
            <div class="relative animate-slide-up">
              <!-- Shopping cart illustration -->
              <div
                class="aspect-square bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden border-2 border-white/20">
                <img src="https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=600&h=600&fit=crop"
                  alt="Shopping cart" class="w-full h-full object-cover opacity-90" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="py-16 bg-white">
      <div class="container-custom">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div class="text-center">
            <div class="text-4xl md:text-5xl font-bold text-svetofor-primary mb-2">100+</div>
            <div class="text-gray-600">Продавница</div>
          </div>
          <div class="text-center">
            <div class="text-4xl md:text-5xl font-bold text-svetofor-primary mb-2">15</div>
            <div class="text-gray-600">Година традиције</div>
          </div>
          <div class="text-center">
            <div class="text-4xl md:text-5xl font-bold text-svetofor-primary mb-2">5000+</div>
            <div class="text-gray-600">Производа</div>
          </div>
          <div class="text-center">
            <div class="text-4xl md:text-5xl font-bold text-svetofor-primary mb-2">1M+</div>
            <div class="text-gray-600">Задовољних купаца</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories Section -->
    <section class="py-16 bg-gray-50">
      <div class="container-custom">
        <h2 class="section-title text-center mb-12">Категорије производа</h2>

        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <div v-for="category in categories" :key="category.name" class="card overflow-hidden group cursor-pointer">
            <div class="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
              <img :src="category.image" :alt="category.name"
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div class="p-4 text-center">
              <h3 class="font-semibold text-svetofor-dark group-hover:text-svetofor-primary transition-colors">
                {{ category.name }}
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-16 bg-white">
      <div class="container-custom">
        <h2 class="section-title text-center mb-12">Зашто Светофор?</h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center p-6">
            <div class="w-24 h-24 bg-svetofor-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg class="w-12 h-12 text-svetofor-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-svetofor-dark mb-3">Најниже цене</h3>
            <p class="text-gray-600">
              Гарантујемо најповољније цене на тржишту са свакодневним попустима
            </p>
          </div>

          <div class="text-center p-6">
            <div class="w-24 h-24 bg-svetofor-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg class="w-12 h-12 text-svetofor-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-svetofor-dark mb-3">Квалитет</h3>
            <p class="text-gray-600">
              Пажљиво бирани производи од проверених домаћих и страних добављача
            </p>
          </div>

          <div class="text-center p-6">
            <div class="w-24 h-24 bg-svetofor-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg class="w-12 h-12 text-svetofor-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-svetofor-dark mb-3">Доступност</h3>
            <p class="text-gray-600">
              Преко 100 локација широм Србије - увек близу вас
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-gradient-to-r from-svetofor-primary to-red-700">
      <div class="container-custom text-center text-white">
        <h2 class="text-3xl md:text-4xl font-bold mb-6">
          Пронађите продавницу у вашој близини
        </h2>
        <p class="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
          Са преко 100 локација широм Србије, увек смо ту за вас
        </p>
        <NuxtLink to="/kontakt"
          class="inline-flex items-center gap-2 bg-white text-svetofor-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Пронађи продавницу
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'default'
})

useHead({
  title: 'Светофор - Главна страница',
  meta: [
    { name: 'description', content: 'Светофор - Највећа трговинска компанија у Србији са преко 100 продајних објеката' }
  ]
})

const categories = [
  {
    name: 'Храна',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop'
  },
  {
    name: 'Пиће',
    image: 'https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?w=400&h=400&fit=crop'
  },
  {
    name: 'Хигијена',
    image: 'https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?w=400&h=400&fit=crop'
  },
  {
    name: 'Кућа',
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400&h=400&fit=crop'
  },
  {
    name: 'Играчке',
    image: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400&h=400&fit=crop'
  },
  {
    name: 'Књиге',
    image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=400&fit=crop'
  },
  {
    name: 'Козметика',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop'
  },
  {
    name: 'Одећа',
    image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400&h=400&fit=crop'
  },
]
</script>

<style scoped>
@keyframes fadeIn {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 1s ease-out;
}

.animate-slide-up {
  animation: slideUp 1s ease-out;
}
</style>