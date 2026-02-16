<template>
  <div>
    <section class="relative bg-gradient-to-r from-svetofor-primary to-red-700 text-white py-20">
      <div class="absolute inset-0 opacity-20">
        <img src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=1200" alt="" class="w-full h-full object-cover" />
      </div>
      <div class="container-custom relative">
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">О нама</h1>
        <p class="text-xl md:text-2xl text-white/90 max-w-3xl">Међународна малопродајна мрежа са традицијом и визијом</p>
      </div>
    </section>

    <section class="py-16 bg-white">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto">
          <p class="text-lg text-gray-700 leading-relaxed mb-6">
            Светофор је део руске <strong>Торгсервис групе</strong> и међународна малопродајна мрежа која је присутна у бројним земљама, укључујући Русију, Белорусију, Белгију, Холандију, Румунију, Чешку, Летонију, Грчку, Естонију, Пољску и друге.
          </p>
          <p class="text-lg text-gray-700 leading-relaxed mb-6">
            Са почетком пословања <strong>2009. године</strong> у Русији, компанија се брзо проширила на поменута тржишта и наставила даље да шири своју понуду и присуство.
          </p>
          <p class="text-lg text-gray-700 leading-relaxed">
            У <strong>Србији</strong>, где је први супермаркет отворен <strong>2021. године</strong>, Светофор је одмах задобио поверење купаца.
          </p>
        </div>
      </div>
    </section>

    <section class="py-16 bg-gray-50">
      <div class="container-custom">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          <div class="text-center">
            <div class="text-5xl font-bold text-svetofor-primary mb-2">2009</div>
            <div class="text-gray-600">Година оснивања</div>
          </div>
          <div class="text-center">
            <div class="text-5xl font-bold text-svetofor-primary mb-2">60+</div>
            <div class="text-gray-600">Продавница у Србији</div>
          </div>
          <div class="text-center">
            <div class="text-5xl font-bold text-svetofor-primary mb-2">15+</div>
            <div class="text-gray-600">Земаља</div>
          </div>
          <div class="text-center">
            <div class="text-5xl font-bold text-svetofor-primary mb-2">100+</div>
            <div class="text-gray-600">Нових продавница</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
useHead({
  title: 'О нама - Светофор'
})
</script>
