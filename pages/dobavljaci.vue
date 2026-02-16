<template>
  <div>
    <section class="relative bg-gradient-to-r from-svetofor-primary to-red-700 text-white py-20">
      <div class="absolute inset-0 opacity-20">
        <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200" alt="" class="w-full h-full object-cover" />
      </div>
      <div class="container-custom relative">
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Услови рада са добављачима</h1>
        <p class="text-xl md:text-2xl text-white/90 max-w-3xl">Постаните наш партнер и растите заједно са нама</p>
      </div>
    </section>

    <section class="py-16 bg-white">
      <div class="container-custom max-w-4xl">
        <div class="card p-8 mb-8 bg-svetofor-primary/5">
          <h2 class="text-2xl font-bold text-svetofor-dark mb-4">Главни услов</h2>
          <p class="text-lg text-gray-700">
            Цена робе са урачунатом доставом је потребно да буде на <strong>20%-30% мања</strong> од цене тог производа код конкуренције.
          </p>
        </div>

        <div class="space-y-6">
          <div class="requirement-item card p-6">
            <h3 class="font-semibold text-lg mb-2">✓ Дистрибуција</h3>
            <p class="text-gray-600">
              Добављач треба да обезбеди све наше продавнице. Ако постоји проблем, достава може да се издржи преко нашег Дистрибутивног центра.
            </p>
          </div>

          <div class="requirement-item card p-6">
            <h3 class="font-semibold text-lg mb-2">✓ Палетна изложеност</h3>
            <p class="text-gray-600">
              Принцип рада се заснива на палетној изложености робе - сва роба је одмах доступна потрошачима.
            </p>
          </div>

          <div class="requirement-item card p-6">
            <h3 class="font-semibold text-lg mb-2">✓ Асортиман</h3>
            <p class="text-gray-600">
              Разноврсна роба: прехрамбена и непрехрамбена (конзерве, месна продукција, папирни програм, текстил, хемија, слаткиши).
            </p>
          </div>

          <div class="requirement-item card p-6">
            <h3 class="font-semibold text-lg mb-2">✓ Брза продаја</h3>
            <p class="text-gray-600">
              Не морате да се бринете да ће роба пропасти - производи се веома брзо продају захваљујући ценовној разлици.
            </p>
          </div>

          <div class="requirement-item card p-6">
            <h3 class="font-semibold text-lg mb-2">✓ Лиценце</h3>
            <p class="text-gray-600">
              Добављач обезбеђује све потребне лиценце и документацију за увоз робе.
            </p>
          </div>

          <div class="requirement-item card p-6 bg-green-50 border-2 border-green-200">
            <h3 class="font-semibold text-lg mb-2 text-green-800">✓ Без накнада</h3>
            <p class="text-gray-700">
              У продавницама «Светофор» <strong>није потребно плаћати за улазак робе</strong> у продавницу или за простор излагања робе.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="py-16 bg-gradient-to-r from-svetofor-primary to-red-700">
      <div class="container-custom text-center text-white">
        <h2 class="text-3xl font-bold mb-6">Спремни за сарадњу?</h2>
        <p class="text-xl mb-8">Предлог сарадње можете послати на:</p>
        <a href="mailto:dobavljaci.svetofor@gmail.com" class="inline-flex items-center gap-2 bg-white text-svetofor-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
          </svg>
          dobavljaci.svetofor@gmail.com
        </a>
        <p class="mt-6 text-white/80 text-sm">Роба која не задовољава ценовну разлику се не узима у разматрање!</p>
      </div>
    </section>
  </div>
</template>

<script setup>
useHead({
  title: 'Услови рада са добављачима - Светофор'
})
</script>
