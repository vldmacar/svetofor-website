<template>
  <div class="min-h-screen flex flex-col">
    <TheHeader />
    <main class="flex-grow">
      <slot />
    </main>
    <TheFooter />
    <ChatWidget />
  </div>
</template>

<script setup>
// Layout component wraps all pages
</script>
