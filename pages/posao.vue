<template>
  <div>
    <section class="relative bg-gradient-to-r from-svetofor-primary to-red-700 text-white py-20">
      <div class="absolute inset-0 opacity-20">
        <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1200" alt="" class="w-full h-full object-cover" />
      </div>
      <div class="container-custom relative">
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Каријера</h1>
        <p class="text-xl md:text-2xl text-white/90 max-w-3xl">Придружите се нашем растућем тиму</p>
      </div>
    </section>

    <section class="py-16 bg-white">
      <div class="container-custom">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-svetofor-dark mb-4">Актуелни конкурси</h2>
          <p class="text-gray-600 max-w-2xl mx-auto">
            Пошаљите свој CV на <a href="mailto:posao.svetofor@gmail.com" class="text-svetofor-primary font-semibold">posao.svetofor@gmail.com</a>
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <!-- Job Position -->
          <div class="card p-8">
            <div class="flex items-start justify-between mb-4">
              <h3 class="text-2xl font-bold text-svetofor-dark">Менаџер развоја</h3>
              <span class="bg-svetofor-primary text-white px-3 py-1 rounded-full text-sm">Пуно радно време</span>
            </div>
            
            <p class="text-gray-700 mb-4">
              Тражење простора који испуњавају услове компаније, преговарање са закуподавцима, отварање продавница.
            </p>
            
            <div class="space-y-2 mb-6">
              <p class="text-sm text-gray-600">✓ Искуство у изради споразума и уговора</p>
              <p class="text-sm text-gray-600">✓ Искуство у отварању продавница</p>
              <p class="text-sm text-gray-600">✓ Познавање грађевинских радова</p>
              <p class="text-sm text-gray-600">✓ Бонус за отварање сваке радње</p>
            </div>
          </div>

          <!-- Job Position -->
          <div class="card p-8">
            <div class="flex items-start justify-between mb-4">
              <h3 class="text-2xl font-bold text-svetofor-dark">Касир</h3>
              <span class="bg-green-600 text-white px-3 py-1 rounded-full text-sm">Без искуства</span>
            </div>
            
            <p class="text-gray-700 mb-4">
              Рад на каси, издавање рачуна, изл агање робе, консултације купаца.
            </p>
            
            <div class="space-y-2 mb-6">
              <p class="text-sm text-gray-600">✓ I, II степен стручне спреме</p>
              <p class="text-sm text-gray-600">✓ Искуство није потребно</p>
              <p class="text-sm text-gray-600">✓ Рад на рачунару</p>
              <p class="text-sm text-gray-600">✓ Контрола квалитета и рокова</p>
            </div>
          </div>

          <!-- Job Position -->
          <div class="card p-8">
            <div class="flex items-start justify-between mb-4">
              <h3 class="text-2xl font-bold text-svetofor-dark">Магационер</h3>
              <span class="bg-svetofor-primary text-white px-3 py-1 rounded-full text-sm">Пуно радно време</span>
            </div>
            
            <p class="text-gray-700 mb-4">
              Утовар, превоз, пренос и истовар терета, сортирање робе.
            </p>
            
            <div class="space-y-2 mb-6">
              <p class="text-sm text-gray-600">✓ I, II степен стручне спреме</p>
              <p class="text-sm text-gray-600">✓ 1 година радног искуства</p>
              <p class="text-sm text-gray-600">✓ Возачка дозвола</p>
              <p class="text-sm text-gray-600">✓ Здравствена способност</p>
            </div>
          </div>

          <!-- Job Position -->
          <div class="card p-8">
            <div class="flex items-start justify-between mb-4">
              <h3 class="text-2xl font-bold text-svetofor-dark">Менаџер категорије</h3>
              <span class="bg-svetofor-primary text-white px-3 py-1 rounded-full text-sm">Менаџмент</span>
            </div>
            
            <p class="text-gray-700 mb-4">
              Оптимизација асортимана, преговори са добављачима, оставривање циљева продаје.
            </p>
            
            <div class="space-y-2 mb-6">
              <p class="text-sm text-gray-600">✓ Искуство у набавци</p>
              <p class="text-sm text-gray-600">✓ Способност анализе</p>
              <p class="text-sm text-gray-600">✓ Предност: знање руског језика</p>
              <p class="text-sm text-gray-600">✓ Усмереност на резултате</p>
            </div>
          </div>

          <!-- Job Position -->
          <div class="card p-8">
            <div class="flex items-start justify-between mb-4">
              <h3 class="text-2xl font-bold text-svetofor-dark">Рачуновођа</h3>
              <span class="bg-svetofor-primary text-white px-3 py-1 rounded-full text-sm">Пуно радно време</span>
            </div>
            
            <p class="text-gray-700 mb-4">
              Обрачун зарада, књижење фактура, припрема документације.
            </p>
            
            <div class="space-y-2 mb-6">
              <p class="text-sm text-gray-600">✓ ВСС економског смера</p>
              <p class="text-sm text-gray-600">✓ Најмање 3 године искуства</p>
              <p class="text-sm text-gray-600">✓ MS Office пакет</p>
              <p class="text-sm text-gray-600">✓ Рад у 1C програму</p>
            </div>
          </div>

          <!-- CTA Card -->
          <div class="card p-8 bg-gradient-to-br from-svetofor-primary to-red-700 text-white">
            <h3 class="text-2xl font-bold mb-4">Нисте пронашли позицију за себе?</h3>
            <p class="mb-6">
              Пошаљите нам свој CV и ми ћемо вас контактирати када се отвори одговарајућа позиција.
            </p>
            <a 
              href="mailto:posao.svetofor@gmail.com"
              class="inline-block bg-white text-svetofor-primary px-6 py-3 rounded-lg font-semibold hover:bg-gray-100"
            >
              Пошаљи CV
            </a>
          </div>
        </div>
      </div>
    </section>

    <section class="py-16 bg-gray-50">
      <div class="container-custom text-center">
        <h2 class="text-3xl font-bold text-svetofor-dark mb-8">Зашто радити у Светофору?</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div class="p-6">
            <div class="w-16 h-16 bg-svetofor-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span class="text-3xl">📈</span>
            </div>
            <h3 class="font-semibold text-lg mb-2">Могућност напретка</h3>
            <p class="text-gray-600">Професионални развој и напредовање у растућој компанији</p>
          </div>

          <div class="p-6">
            <div class="w-16 h-16 bg-svetofor-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span class="text-3xl">🤝</span>
            </div>
            <h3 class="font-semibold text-lg mb-2">Пријатно окружење</h3>
            <p class="text-gray-600">Рад у тиму са одличним условима</p>
          </div>

          <div class="p-6">
            <div class="w-16 h-16 bg-svetofor-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span class="text-3xl">💼</span>
            </div>
            <h3 class="font-semibold text-lg mb-2">Стабилност</h3>
            <p class="text-gray-600">Део међународне компаније са традицијом</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
useHead({
  title: 'Каријера - Светофор'
})
</script>
