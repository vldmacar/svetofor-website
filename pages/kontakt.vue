<template>
  <div>
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-r from-svetofor-primary to-red-700 text-white py-20">
      <div class="absolute inset-0 opacity-20">
        <img src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1200" alt=""
          class="w-full h-full object-cover" />
      </div>
      <div class="container-custom relative">
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Наши маркети</h1>
        <p class="text-xl md:text-2xl text-white/90 max-w-3xl">Пронађите Светофор продавницу у вашој близини - преко 60
          локација широм Србије</p>
      </div>
    </section>

    <!-- Headquarters Contact -->
    <section class="py-12 bg-white border-b">
      <div class="container-custom">
        <div class="flex flex-col md:flex-row gap-8 items-center justify-center">
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 bg-svetofor-primary/10 rounded-full flex items-center justify-center">
              <svg class="w-6 h-6 text-svetofor-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
            </div>
            <div>
              <div class="text-sm text-gray-500">Главна канцеларија</div>
              <div class="font-semibold">Булевар маршала Толбухина 42/I</div>
            </div>
          </div>

          <div class="flex items-center gap-4">
            <div class="w-12 h-12 bg-svetofor-primary/10 rounded-full flex items-center justify-center">
              <svg class="w-6 h-6 text-svetofor-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div>
              <div class="text-sm text-gray-500">Телефон дирекције</div>
              <a href="tel:011 69 02 296" class="font-semibold text-svetofor-primary">011 69 02 296</a>
            </div>
          </div>

          <div class="flex items-center gap-4">
            <div class="w-12 h-12 bg-svetofor-primary/10 rounded-full flex items-center justify-center">
              <svg class="w-6 h-6 text-svetofor-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <div class="text-sm text-gray-500">Email</div>
              <a href="mailto:office.beltorg@gmail.com"
                class="font-semibold text-svetofor-primary">office.beltorg@gmail.com</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Store Locator -->
    <section class="py-16 bg-gray-50">
      <div class="container-custom">
        <!-- Stats -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div class="bg-white rounded-xl p-6 text-center shadow-sm">
            <div class="text-4xl font-bold text-svetofor-primary mb-2">{{ stores.length }}</div>
            <div class="text-gray-600 text-sm">Укупно продавница</div>
          </div>
          <div class="bg-white rounded-xl p-6 text-center shadow-sm">
            <div class="text-4xl font-bold text-svetofor-primary mb-2">{{ uniqueCities.length }}</div>
            <div class="text-gray-600 text-sm">Градова</div>
          </div>
          <div class="bg-white rounded-xl p-6 text-center shadow-sm">
            <div class="text-4xl font-bold text-svetofor-primary mb-2">{{ filteredStores.length }}</div>
            <div class="text-gray-600 text-sm">Приказано</div>
          </div>
          <div class="bg-white rounded-xl p-6 text-center shadow-sm">
            <div class="text-4xl font-bold text-green-600 mb-2">{{ openStores }}</div>
            <div class="text-gray-600 text-sm">Отворено</div>
          </div>
        </div>

        <div class="lg:flex gap-8">
          <!-- Filters Sidebar -->
          <div class="lg:w-80 mb-8 lg:mb-0">
            <div class="bg-white rounded-xl p-6 shadow-sm sticky top-4">
              <h3 class="font-bold text-lg mb-4">Филтрирај продавнице</h3>

              <!-- Search -->
              <div class="mb-6">
                <label class="block text-sm font-medium text-gray-700 mb-2">Претрага</label>
                <input v-model="searchQuery" type="text" placeholder="Претражи по граду или адреси..."
                  class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-svetofor-primary focus:ring-2 focus:ring-svetofor-primary/20 focus:outline-none" />
              </div>

              <!-- City Filter -->
              <div class="mb-6">
                <label class="block text-sm font-medium text-gray-700 mb-2">Град</label>
                <select v-model="selectedCity"
                  class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-svetofor-primary focus:ring-2 focus:ring-svetofor-primary/20 focus:outline-none">
                  <option value="">Сви градови</option>
                  <option v-for="city in uniqueCities" :key="city" :value="city">
                    {{ city }}
                  </option>
                </select>
              </div>

              <!-- Working Hours Filter -->
              <div class="mb-6">
                <label class="flex items-center gap-2 cursor-pointer">
                  <input v-model="showOpenOnly" type="checkbox"
                    class="w-4 h-4 text-svetofor-primary rounded focus:ring-svetofor-primary" />
                  <span class="text-sm text-gray-700">Приказ само отворених</span>
                </label>
              </div>

              <!-- Reset -->
              <button @click="resetFilters"
                class="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                Ресетуј филтере
              </button>
            </div>
          </div>

          <!-- Store Grid -->
          <div class="flex-1">
            <div v-if="filteredStores.length === 0" class="text-center py-12">
              <div class="text-6xl mb-4">🏪</div>
              <p class="text-xl text-gray-600 mb-2">Нема резултата</p>
              <p class="text-gray-500">Покушајте са другим филтерима</p>
            </div>

            <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              <div v-for="store in filteredStores" :key="store.code"
                class="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group">
                <!-- Store Image -->
                <div class="h-48 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 relative">
                  <img :src="store.image" :alt="store.name"
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <!-- Store Code Badge -->
                  <div
                    class="absolute top-4 left-4 bg-svetofor-primary text-white px-3 py-1 rounded-full text-sm font-bold">
                    {{ store.code }}
                  </div>
                  <!-- Status Badge -->
                  <div class="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold"
                    :class="store.isOpen ? 'bg-green-500 text-white' : 'bg-gray-500 text-white'">
                    {{ store.isOpen ? '● Отворено' : '● Затворено' }}
                  </div>
                </div>

                <!-- Store Info -->
                <div class="p-6">
                  <h3 class="font-bold text-xl text-svetofor-dark mb-3">{{ store.name }}</h3>

                  <div class="space-y-2 mb-4">
                    <div class="flex items-start text-gray-600 text-sm">
                      <svg class="w-5 h-5 mr-2 mt-0.5 flex-shrink-0 text-svetofor-primary" fill="none"
                        stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>{{ store.address }}</span>
                    </div>

                    <div class="flex items-center text-gray-600 text-sm">
                      <svg class="w-5 h-5 mr-2 flex-shrink-0 text-svetofor-primary" fill="none" stroke="currentColor"
                        viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <a :href="`tel:${store.phone ? store.phone.replace(/[\s\/]/g, '') : '0116902296'}`"
                        class="text-svetofor-primary hover:underline">
                        {{ store.phone || '011 69 02 296' }}
                      </a>
                    </div>

                    <div class="flex items-center text-gray-600 text-sm">
                      <svg class="w-5 h-5 mr-2 flex-shrink-0 text-svetofor-primary" fill="none" stroke="currentColor"
                        viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{{ store.hours }}</span>
                    </div>
                  </div>

                  <!-- Action Buttons -->
                  <div class="flex gap-2">
                    <a :href="`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(store.address + ', ' + store.city + ', Србија')}`"
                      target="_blank" rel="noopener noreferrer"
                      class="flex-1 px-4 py-2 bg-svetofor-primary text-white rounded-lg text-center text-sm font-medium hover:bg-red-700 transition-colors flex items-center justify-center gap-2">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      Локација
                    </a>
                    <a :href="`tel:${store.phone ? store.phone.replace(/[\s\/]/g, '') : '0116902296'}`"
                      class="flex-1 px-4 py-2 border-2 border-svetofor-primary text-svetofor-primary rounded-lg text-sm font-medium hover:bg-svetofor-primary hover:text-white transition-colors flex items-center justify-center gap-2">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      Позови
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

useHead({
  title: 'Наши маркети - Светофор',
  meta: [
    { name: 'description', content: 'Пронађите Светофор продавницу у вашој близини. Преко 60 локација широм Србије.' }
  ]
})

const searchQuery = ref('')
const selectedCity = ref('')
const showOpenOnly = ref(false)

const stores = [
  { code: 'SV-1', name: 'Београд - Рајкова', city: 'Београд', address: 'Рајкова 22', phone: '011/7129-188', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800', isOpen: true },
  { code: 'SV-2', name: 'Београд - Пека Дапчевића', city: 'Београд', address: 'Булевар Пека Дапчевића 28', phone: '', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800', isOpen: true },
  { code: 'SV-3', name: 'Београд - Конјарник', city: 'Београд', address: 'Владимира Томановића 59', phone: '', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=800', isOpen: false },
  { code: 'SV-4', name: 'Београд - Звездара', city: 'Београд', address: 'Смедеревски пут 25м', phone: '', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=800', isOpen: true },
  { code: 'SV-5', name: 'Београд - Вилине Воде', city: 'Београд', address: 'Вилине Воде 47', phone: '', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800', isOpen: true },
  { code: 'SV-6', name: 'Лештане', city: 'Лештане', address: 'Кружни пут бб', phone: '011/4112354', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1580196969807-cc6de06c05be?w=800', isOpen: true },
  { code: 'SV-7', name: 'Панчево', city: 'Панчево', address: 'Zmaja Ognjenog Vuka 1', phone: '', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800', isOpen: true },
  { code: 'SV-8', name: 'Нови Сад - Футог', city: 'Нови Сад', address: 'Вука Караџића 3', phone: '', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=800', isOpen: true },
  { code: 'SV-9', name: 'Нови Сад - Мега Рода', city: 'Нови Сад', address: 'Темерински пут 50', phone: '021/3104139', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=800', isOpen: true },
  { code: 'SV-10', name: 'Суботица', city: 'Суботица', address: 'Лошињска 12', phone: '024/210119', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800', isOpen: false },
  { code: 'SV-11', name: 'Суботица 2', city: 'Суботица', address: 'Jovana Mikića 2a', phone: '', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1580196969807-cc6de06c05be?w=800', isOpen: true },
  { code: 'SV-12', name: 'Суботица 3', city: 'Суботица', address: 'Ul.Edvina Zdovca 4', phone: '', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800', isOpen: true },
  { code: 'SV-13', name: 'Сомбор', city: 'Сомбор', address: 'Стапарски пут бб', phone: '', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=800', isOpen: true },
  { code: 'SV-14', name: 'Сомбор 2', city: 'Сомбор', address: 'Филипа Кљајића 81', phone: '025/310001', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=800', isOpen: true },
  { code: 'SV-15', name: 'Шид', city: 'Шид', address: 'Svetog Save 70', phone: '', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800', isOpen: true },
  { code: 'SV-16', name: 'Врбас', city: 'Врбас', address: 'Maršala Tita 41', phone: '', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1580196969807-cc6de06c05be?w=800', isOpen: true },
  { code: 'SV-17', name: 'Зрењанин', city: 'Зрењанин', address: 'Михајловачка 32', phone: '023/610151', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800', isOpen: false },
  { code: 'SV-18', name: 'Зрењанин 2', city: 'Зрењанин', address: 'Железничка бб', phone: '023/610155', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=800', isOpen: true },
  { code: 'SV-19', name: 'Зрењанин 3', city: 'Зрењанин', address: 'Pere Dobrinovića 23', phone: '', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=800', isOpen: true },
  { code: 'SV-20', name: 'Кикинда', city: 'Кикинда', address: 'Николе Тесле 6', phone: '', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800', isOpen: true },
  { code: 'SV-21', name: 'Кикинда 2', city: 'Кикинда', address: 'Srbobranska 51', phone: '', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1580196969807-cc6de06c05be?w=800', isOpen: true },
  { code: 'SV-22', name: 'Бачка Паланка', city: 'Бачка Паланка', address: 'Новосадски пут бб', phone: '', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800', isOpen: true },
  { code: 'SV-23', name: 'Нови Бечеј', city: 'Нови Бечеј', address: 'Башаидски пут бб', phone: '', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=800', isOpen: true },
  { code: 'SV-24', name: 'Сента', city: 'Сента', address: 'Индустријски пут 9', phone: '', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=800', isOpen: true },
  { code: 'SV-25', name: 'Апатин', city: 'Апатин', address: 'Трг Ослобођења 7а', phone: '025/310829', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800', isOpen: true },
  { code: 'SV-26', name: 'Лаћарак', city: 'Лаћарак', address: '1.Октобра бб', phone: '037/211237', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1580196969807-cc6de06c05be?w=800', isOpen: true },
  { code: 'SV-27', name: 'Сремска Митровица', city: 'Сремска Митровица', address: 'Palanка 134', phone: '022/810697', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800', isOpen: false },
  { code: 'SV-28', name: 'Шабац', city: 'Шабац', address: 'Хајдук Вељкова 12', phone: '015/610200', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=800', isOpen: true },
  { code: 'SV-29', name: 'Лозница', city: 'Лозница', address: 'Filipa Kljajića 1', phone: '015/610028', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=800', isOpen: true },
  { code: 'SV-30', name: 'Ваљево', city: 'Ваљево', address: 'Димитрија Митровића 12', phone: '014/510023', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800', isOpen: true },
  { code: 'SV-31', name: 'Обреновац', city: 'Обреновац', address: 'Aleksandra Ace Simovica 92', phone: '', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1580196969807-cc6de06c05be?w=800', isOpen: true },
  { code: 'SV-32', name: 'Младеновац', city: 'Младеновац', address: 'Светолика Ранковића 129 Д', phone: '011/4127223', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800', isOpen: true },
  { code: 'SV-33', name: 'Смедерево', city: 'Смедерево', address: 'Шалиначка бб', phone: '', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=800', isOpen: true },
  { code: 'SV-34', name: 'Смедеревска Паланка', city: 'Смедеревска Паланка', address: 'Industrijska 68b', phone: '026/210071', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=800', isOpen: true },
  { code: 'SV-35', name: 'Велика Плана', city: 'Велика Плана', address: 'Милоша Великог 32А', phone: '026/210780', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800', isOpen: true },
  { code: 'SV-36', name: 'Крагујевац', city: 'Крагујевац', address: 'Слободе 3г', phone: '034/2100113', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1580196969807-cc6de06c05be?w=800', isOpen: true },
  { code: 'SV-37', name: 'Крагујевац 2', city: 'Крагујевац', address: 'Косовска 8А', phone: '034/2100060', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800', isOpen: true },
  { code: 'SV-38', name: 'Чачак', city: 'Чачак', address: 'Милана Милошевића 24', phone: '032/410205', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=800', isOpen: false },
  { code: 'SV-39', name: 'Чачак 2', city: 'Чачак', address: 'Владике Николаја Велимировића 38', phone: '', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=800', isOpen: true },
  { code: 'SV-40', name: 'Пожега', city: 'Пожега', address: 'Knjaza Milosa 95', phone: '031/610042', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800', isOpen: true },
  { code: 'SV-41', name: 'Ниш', city: 'Ниш', address: 'Топличог Партизанског Одреда 185', phone: '', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1580196969807-cc6de06c05be?w=800', isOpen: true },
  { code: 'SV-42', name: 'Алексинац', city: 'Алексинац', address: 'Војводе Путника 56', phone: '018/3101016', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800', isOpen: true },
  { code: 'SV-43', name: 'Лесковац', city: 'Лесковац', address: 'Симе Погачаревића 5', phone: '016/610297', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=800', isOpen: true },
  { code: 'SV-44', name: 'Врњачка Бања', city: 'Врњачка Бања', address: 'Mihaila Pupina 29', phone: '036/210607', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=800', isOpen: true },
  { code: 'SV-45', name: 'Крушевац', city: 'Крушевац', address: 'Источна обилазница 4', phone: '037/211237', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800', isOpen: true },
  { code: 'SV-46', name: 'Крушевац 2', city: 'Крушевац', address: 'Кошеви бб', phone: '037/211159', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1580196969807-cc6de06c05be?w=800', isOpen: true },
  { code: 'SV-47', name: 'Трстеник', city: 'Трстеник', address: 'Љубостињска 89', phone: '037/211162', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800', isOpen: true },
  { code: 'SV-48', name: 'Параћин', city: 'Параћин', address: 'Главачки пут бб', phone: '035/790104', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=800', isOpen: true },
  { code: 'SV-49', name: 'Нови Пазар', city: 'Нови Пазар', address: 'Meše Selimović 4A', phone: '', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=800', isOpen: true },
  { code: 'SV-50', name: 'Нови Пазар 2', city: 'Нови Пазар', address: 'Руђера Бошковића 138', phone: '', hours: '08:00 - 22:00', image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800', isOpen: true },
]

const uniqueCities = computed(() => {
  return [...new Set(stores.map(s => s.city))].sort()
})

const filteredStores = computed(() => {
  return stores.filter(store => {
    const matchesSearch = !searchQuery.value ||
      store.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      store.city.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      store.address.toLowerCase().includes(searchQuery.value.toLowerCase())

    const matchesCity = !selectedCity.value || store.city === selectedCity.value

    const matchesOpen = !showOpenOnly.value || store.isOpen

    return matchesSearch && matchesCity && matchesOpen
  })
})

const openStores = computed(() => {
  return stores.filter(s => s.isOpen).length
})

const resetFilters = () => {
  searchQuery.value = ''
  selectedCity.value = ''
  showOpenOnly.value = false
}
</script>