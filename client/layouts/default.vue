<template>
  <div class="min-h-screen flex flex-col bg-white text-[#1a2b42] overflow-x-hidden">
    <SiteHeader />
    <main class="flex-1 w-full min-w-0">
      <slot />
    </main>
    <SiteFooter />

    <!-- Floating WhatsApp Button -->
    <a
      href="https://wa.me/919016289684"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      class="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#20bd5a] hover:scale-105 transition-all flex items-center justify-center"
    >
      <WhatsAppIcon class="w-7 h-7 sm:w-8 sm:h-8" />
    </a>
  </div>
</template>
