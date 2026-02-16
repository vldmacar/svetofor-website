<template>
  <div class="fixed bottom-6 right-6 z-50">
    <!-- Chat Button -->
    <Transition name="scale">
      <button
        v-if="!isOpen"
        @click="toggleChat"
        class="w-16 h-16 bg-gradient-to-br from-svetofor-primary to-red-700 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group hover:scale-110"
        aria-label="Open chat"
      >
        <svg class="w-8 h-8 text-white group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>
        </svg>
        <!-- Notification Badge -->
        <span v-if="hasNewMessage" class="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
          <span class="animate-ping absolute w-full h-full bg-green-400 rounded-full opacity-75"></span>
          <span class="text-xs text-white font-bold">!</span>
        </span>
      </button>
    </Transition>

    <!-- Chat Window -->
    <Transition name="slide-up">
      <div
        v-if="isOpen"
        class="bg-white rounded-2xl shadow-2xl w-96 max-w-[calc(100vw-3rem)] h-[600px] max-h-[80vh] flex flex-col overflow-hidden"
      >
        <!-- Header -->
        <div class="bg-gradient-to-r from-svetofor-primary to-red-700 text-white p-4 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <span class="text-2xl">🤖</span>
            </div>
            <div>
              <h3 class="font-bold">Светофор Асистент</h3>
              <p class="text-xs text-white/80">Увек ту да помогнем</p>
            </div>
          </div>
          <button
            @click="toggleChat"
            class="w-8 h-8 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <!-- Messages -->
        <div ref="messagesContainer" class="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
          <div
            v-for="(message, index) in messages"
            :key="index"
            class="flex"
            :class="message.sender === 'user' ? 'justify-end' : 'justify-start'"
          >
            <div
              class="max-w-[80%] rounded-2xl px-4 py-2 animate-fade-in"
              :class="message.sender === 'user' 
                ? 'bg-svetofor-primary text-white rounded-br-none' 
                : 'bg-white text-gray-800 shadow-sm rounded-bl-none'"
            >
              <p class="text-sm whitespace-pre-wrap">{{ message.text }}</p>
              <p class="text-xs mt-1 opacity-70">{{ message.time }}</p>
            </div>
          </div>

          <!-- Typing Indicator -->
          <div v-if="isTyping" class="flex justify-start animate-fade-in">
            <div class="bg-white rounded-2xl px-4 py-3 shadow-sm rounded-bl-none">
              <div class="flex gap-1">
                <span class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0ms"></span>
                <span class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 150ms"></span>
                <span class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 300ms"></span>
              </div>
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div v-if="messages.length === 1" class="px-4 pb-2 space-y-2">
          <p class="text-xs text-gray-500 mb-2">Брза питања:</p>
          <button
            v-for="action in quickActions"
            :key="action"
            @click="sendMessage(action)"
            class="w-full text-left px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm transition-colors"
          >
            {{ action }}
          </button>
        </div>

        <!-- Input -->
        <div class="p-4 border-t bg-white">
          <form @submit.prevent="handleSubmit" class="flex gap-2">
            <input
              v-model="userInput"
              type="text"
              placeholder="Напиши поруку..."
              class="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-svetofor-primary focus:ring-2 focus:ring-svetofor-primary/20"
              :disabled="isTyping"
            />
            <button
              type="submit"
              :disabled="!userInput.trim() || isTyping"
              class="w-10 h-10 bg-svetofor-primary text-white rounded-full flex items-center justify-center hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
              </svg>
            </button>
          </form>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, nextTick, onMounted } from 'vue'

const isOpen = ref(false)
const userInput = ref('')
const isTyping = ref(false)
const hasNewMessage = ref(false)
const messagesContainer = ref(null)

const messages = ref([
  {
    sender: 'bot',
    text: 'Здраво! 👋 Ја сам Светофор асистент. Како вам могу помоћи данас?',
    time: new Date().toLocaleTimeString('sr-RS', { hour: '2-digit', minute: '2-digit' })
  }
])

const quickActions = [
  'Где је најближа продавница?',
  'Радно време продавница',
  'Како да постанем добављач?',
  'Слободне позиције'
]

const toggleChat = () => {
  isOpen.value = !isOpen.value
  if (isOpen.value) {
    hasNewMessage.value = false
    nextTick(() => {
      scrollToBottom()
    })
  }
}

const handleSubmit = async () => {
  if (!userInput.value.trim()) return

  const userMessage = userInput.value
  addMessage('user', userMessage)
  userInput.value = ''

  await getAIResponse(userMessage)
}

const sendMessage = async (text) => {
  addMessage('user', text)
  await getAIResponse(text)
}

const addMessage = (sender, text) => {
  messages.value.push({
    sender,
    text,
    time: new Date().toLocaleTimeString('sr-RS', { hour: '2-digit', minute: '2-digit' })
  })
  nextTick(() => {
    scrollToBottom()
  })
}

const getAIResponse = async (userMessage) => {
  isTyping.value = true

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message: userMessage })
    })

    const data = await response.json()
    
    // Simulate typing delay
    await new Promise(resolve => setTimeout(resolve, 800))
    
    isTyping.value = false
    addMessage('bot', data.response)
    
    if (!isOpen.value) {
      hasNewMessage.value = true
    }
  } catch (error) {
    isTyping.value = false
    addMessage('bot', 'Извините, дошло је до грешке. Молимо покушајте поново.')
  }
}

const scrollToBottom = () => {
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}

onMounted(() => {
  // Show welcome notification after 3 seconds
  setTimeout(() => {
    if (!isOpen.value) {
      hasNewMessage.value = true
    }
  }, 3000)
})
</script>

<style scoped>
.scale-enter-active,
.scale-leave-active {
  transition: all 0.3s ease;
}

.scale-enter-from,
.scale-leave-to {
  transform: scale(0);
  opacity: 0;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.3s ease;
}

.slide-up-enter-from {
  transform: translateY(100%);
  opacity: 0;
}

.slide-up-leave-to {
  transform: translateY(50%);
  opacity: 0;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 0.3s ease;
}
</style>
