<template>
  <div>
    <!-- Hero Section -->
    <section class="bg-gradient-to-r from-svetofor-primary to-red-700 text-white py-16 md:py-24">
      <div class="container-custom">
        <div class="max-w-3xl animate-fade-in">
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Услови изнајмљивања простора
          </h1>
          <p class="text-xl md:text-2xl text-white/90 mb-8">
            Постаните део Светофор породице - услови и критеријуми за изнајмљивање простора за наше продавнице
          </p>
          <a 
            href="#requirements" 
            class="inline-block bg-white text-svetofor-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Погледај услове
          </a>
        </div>
      </div>
    </section>

    <!-- Introduction -->
    <section class="py-16 bg-white">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h2 class="text-3xl md:text-4xl font-bold text-svetofor-dark mb-6">
            Тражите поузданог закупца?
          </h2>
          <p class="text-lg text-gray-600 leading-relaxed">
            Светофор је један од највећих трговинских ланаца у Србији. Ако поседујете простор који испуњава наше критеријуме, позивамо вас да нас контактирате ради дугорочне сарадње.
          </p>
        </div>
      </div>
    </section>

    <!-- Requirements Section -->
    <section id="requirements" class="py-16 bg-gray-50">
      <div class="container-custom">
        <div class="text-center mb-12">
          <h2 class="section-title">Технички услови и критеријуми</h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            Молимо вас да пажљиво прочитате следеће услове. Ако ваш простор испуњава ове критеријуме, будите слободни да нас контактирате.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          <div 
            v-for="(requirement, index) in requirements" 
            :key="index"
            class="card p-6 requirement-item animate-slide-up"
            :style="{ animationDelay: `${index * 0.05}s` }"
          >
            <div class="flex items-start gap-4">
              <div class="flex-shrink-0 w-12 h-12 bg-svetofor-primary/10 rounded-lg flex items-center justify-center">
                <span class="text-svetofor-primary font-bold text-lg">{{ index + 1 }}</span>
              </div>
              <div class="flex-grow">
                <h3 class="font-semibold text-svetofor-dark mb-2 text-lg">
                  {{ requirement.title }}
                </h3>
                <p class="text-gray-600">
                  {{ requirement.description }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Key Features -->
    <section class="py-16 bg-white">
      <div class="container-custom">
        <h2 class="section-title text-center mb-12">Зашто изабрати Светофор?</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div class="text-center p-6">
            <div class="w-20 h-20 bg-svetofor-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-10 h-10 text-svetofor-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 class="font-semibold text-xl text-svetofor-dark mb-3">Поуздан партнер</h3>
            <p class="text-gray-600">Дугогодишње искуство у трговинском пословању</p>
          </div>

          <div class="text-center p-6">
            <div class="w-20 h-20 bg-svetofor-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-10 h-10 text-svetofor-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
              </svg>
            </div>
            <h3 class="font-semibold text-xl text-svetofor-dark mb-3">Стална експанзија</h3>
            <p class="text-gray-600">Континуирано отварање нових продајних објеката</p>
          </div>

          <div class="text-center p-6">
            <div class="w-20 h-20 bg-svetofor-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-10 h-10 text-svetofor-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 class="font-semibold text-xl text-svetofor-dark mb-3">Фер услови</h3>
            <p class="text-gray-600">Транспарентни и праведни услови сарадње</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact CTA -->
    <section class="py-16 bg-gradient-to-r from-svetofor-primary to-red-700">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center text-white">
          <h2 class="text-3xl md:text-4xl font-bold mb-6">
            Имате простор који одговара нашим условима?
          </h2>
          <p class="text-xl mb-8 text-white/90">
            Пошаљите нам своју понуду и постаните део Светофор мреже
          </p>
          
          <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="mailto:razvitije.svetofor@gmail.com"
              class="inline-flex items-center gap-2 bg-white text-svetofor-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              Пошаљи понуду
            </a>
            
            <a 
              href="#requirements"
              class="inline-flex items-center gap-2 bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-svetofor-primary transition-all duration-200"
            >
              Погледај услове поново
            </a>
          </div>

          <p class="mt-8 text-white/80">
            Email: <a href="mailto:razvitije.svetofor@gmail.com" class="underline hover:text-white">razvitije.svetofor@gmail.com</a>
          </p>
        </div>
      </div>
    </section>

    <!-- New Stores Section -->
    <section class="py-16 bg-gray-50">
      <div class="container-custom">
        <h2 class="section-title text-center mb-12">Недавно отворене продавнице</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div class="card overflow-hidden group">
            <div class="h-64 bg-gray-200 overflow-hidden">
              <img 
                src="/images/store-surdulica.jpg" 
                alt="Светофор Сурдулица"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div class="p-6">
              <h3 class="font-semibold text-2xl text-svetofor-dark mb-2">Сурдулица</h3>
              <p class="text-gray-600 mb-4">
                Нови објекат на 1200 квадратних метара у улици Бело Поље бб.
              </p>
              <div class="flex items-center text-svetofor-primary">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
                ул. Бело Поље бб, Сурдулица
              </div>
            </div>
          </div>

          <div class="card overflow-hidden group">
            <div class="h-64 bg-gray-200 overflow-hidden">
              <img 
                src="/images/store-novi-pazar.jpg" 
                alt="Светофор Нови Пазар"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div class="p-6">
              <h3 class="font-semibold text-2xl text-svetofor-dark mb-2">Нови Пазар</h3>
              <p class="text-gray-600 mb-4">
                Нови објекат на 900 квадратних метара у улици Руђера Бошковића.
              </p>
              <div class="flex items-center text-svetofor-primary">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
                ул. Руђера Бошковића 138, Нови Пазар
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'default'
})

const requirements = [
  {
    title: 'Висина објекта',
    description: 'Минимум 4 метра'
  },
  {
    title: 'Површина простора',
    description: 'Од 850 до 1200 квадратних метара'
  },
  {
    title: 'Структура простора',
    description: 'Једнопросторна хала, без преградних зидова или више мањих просторија'
  },
  {
    title: 'Хладна просторија',
    description: 'Хладњача око 8%-10% од целокупног простора, температура од 0-4 степена'
  },
  {
    title: 'Осветљење',
    description: 'Минимум 350 лукса'
  },
  {
    title: 'Под',
    description: 'Индустријски подови са премазом против прашине и влаге'
  },
  {
    title: 'Водоводна и канализациона мрежа',
    description: 'Обезбеђена функционална водоводна и канализациона мрежа'
  },
  {
    title: 'Електрична енергија',
    description: 'Минимум 40 kW обезбеђене електричне енергије'
  },
  {
    title: 'Температура',
    description: 'Температура у објекту мора бити од 18 до 24 степена'
  },
  {
    title: 'Климатизација',
    description: 'Грејање, хлађење и вентилација по избору'
  },
  {
    title: 'Улази',
    description: 'Два улаза - предњи за купце и један за истовар робе'
  },
  {
    title: 'Паркинг простор',
    description: 'Обезбеђен паркинг простор за купце'
  },
  {
    title: 'Завршна обрада зидова',
    description: 'Зидови обојени светлим бојама'
  },
  {
    title: 'Сигурносни системи',
    description: 'Противпожарни и противпровални аларм'
  },
  {
    title: 'Власничка документација',
    description: 'Власнички папири и укњижен простор'
  }
]
</script>

<style scoped>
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

.animate-slide-up {
  animation: slideUp 0.6s ease-out forwards;
  opacity: 0;
}
</style>
