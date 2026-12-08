<template>
  <div id="top">
    <!-- 1. HERO SECTION -->
    <section class="hero-gradient text-white py-16 lg:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <!-- Left Content -->
          <div class="lg:col-span-7 space-y-5">
            <h1 class="text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.15] tracking-tight">
              Local SEO,
              <span class="text-[#b6ef6b]">Website Strategy</span>
              &amp; Google Business Profile Expert for Service Businesses
            </h1>

            <div class="space-y-4 text-sm sm:text-base text-white/90 leading-relaxed max-w-2xl">
              <p>
                Helping service businesses improve their online visibility through practical website strategy, Local
                SEO, Google Business Profile optimisation, and AI Search Visibility.
              </p>
              <p>
                Rather than chasing rankings alone, the focus is on helping the right customers discover your business,
                understand your services, and feel confident enough to contact you.
              </p>
              <p>
                With over 16 years of experience, I work with consultants, doctors, lawyers, CA firms, manufacturers,
                and other service businesses across India and internationally.
              </p>
            </div>

            <p class="text-xs sm:text-[13px] font-bold italic text-white/95 pt-1">
              16+ Years Experience | Website Strategy | Local SEO | Google Business Profile | AI Search Visibility |
              India &amp; International Clients
            </p>

            <div class="flex flex-wrap items-center gap-3.5 pt-2">
              <NuxtLink
                to="/contact-me"
                class="inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#86d61d] hover:bg-[#74bf14] text-white text-sm font-semibold shadow-sm transition-colors"
              >
                Get Free Strategy Call
              </NuxtLink>
              <NuxtLink
                to="/blog"
                class="inline-flex items-center justify-center px-6 py-3 rounded-md bg-white hover:bg-slate-50 text-[#475569] text-sm font-semibold shadow-sm transition-colors"
              >
                View Case Studies
              </NuxtLink>
            </div>

            <p class="text-xs text-white/85 pt-1">
              Former freelance web designer, now focused on helping service businesses grow with proven SEO strategies.
            </p>
          </div>

          <!-- Right Portrait -->
          <div class="lg:col-span-5 flex justify-center lg:justify-end">
            <div class="w-full max-w-[440px] rounded-2xl overflow-hidden shadow-2xl bg-white/10">
              <img
                src="/images/hero-portrait.jpg"
                alt="Ranu Patel - Local SEO & Website Strategy Expert"
                class="w-full h-auto object-cover block"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. RECOGNITION STRIP -->
    <section class="py-10 bg-white border-b border-slate-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p class="text-center text-xs sm:text-sm font-medium text-[#6c7a8c] mb-6">
          Recognized as a Mentor, Speaker &amp; Local SEO Expert
        </p>

        <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3.5">
          <div
            v-for="badge in recognitionBadges"
            :key="badge.label"
            class="bg-white rounded-xl border border-slate-100 shadow-[0_2px_8px_rgba(15,23,42,0.03)] px-3 py-4 flex flex-col items-center justify-center text-center gap-2 hover:border-[#86d61d]/40 transition-colors"
          >
            <component :is="iconMap[badge.icon]" class="w-5 h-5 text-[#86d61d]" />
            <span class="text-[11px] font-semibold text-[#475569] leading-tight">
              {{ badge.label }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. BUSINESSES I'VE WORKED WITH -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-12">
          <h2 class="text-3xl sm:text-4xl font-bold text-[#1a2b42] tracking-tight">
            Businesses I've Worked With Across India &amp; Internationally
          </h2>
          <p class="mt-3 text-sm text-[#5c6b7f] leading-relaxed">
            Supporting consultants, healthcare professionals, manufacturers, agencies, local businesses, startups, and
            growing brands with practical digital growth strategies.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="client in clientBusinesses"
            :key="client.name"
            class="bg-white rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] px-6 py-8 text-center hover:shadow-md transition-shadow"
          >
            <h3 class="text-base font-bold text-[#073566]">{{ client.name }}</h3>
            <p class="mt-1.5 text-xs font-medium text-[#5c6b7f]">{{ client.industry }}</p>
            <p class="mt-0.5 text-xs text-[#6c7a8c]">{{ client.location }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. DELIVERING MEASURABLE BUSINESS GROWTH -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-12">
          <h2 class="text-3xl sm:text-4xl font-bold text-[#1a2b42] tracking-tight">
            Delivering Measurable Business Growth
          </h2>
          <p class="mt-3 text-sm text-[#5c6b7f] leading-relaxed">
            Every business begins from a different starting point. The outcomes below illustrate the types of
            improvements that can result from a structured digital strategy rather than guaranteed results.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
          <div
            v-for="item in measurableOutcomes"
            :key="item.title"
            class="bg-white rounded-2xl border border-slate-100 shadow-[0_4px_16px_rgba(15,23,42,0.04)] px-6 py-8 text-center flex flex-col items-center"
          >
            <div class="w-10 h-10 rounded-full bg-slate-50 text-[#1a2b42] flex items-center justify-center mb-4">
              <component :is="iconMap[item.icon]" class="w-5 h-5" />
            </div>
            <h3 class="text-base font-bold text-[#86d61d] leading-snug mb-2.5">
              {{ item.title }}
            </h3>
            <p class="text-xs sm:text-[13px] text-[#5c6b7f] leading-relaxed">
              {{ item.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. STRATEGIC SERVICES THAT DRIVE RESULTS -->
    <section id="services" class="py-20 bg-[#f8fafc]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-12">
          <h2 class="text-3xl sm:text-4xl font-bold text-[#1a2b42] tracking-tight">
            Strategic Services That Drive Results
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-7">
          <div
            v-for="service in strategicServices"
            :key="service.title"
            class="bg-white rounded-2xl border border-slate-100 shadow-[0_4px_18px_rgba(15,23,42,0.04)] p-8 flex flex-col justify-between"
          >
            <div>
              <div class="flex items-center gap-4 mb-5">
                <div class="w-11 h-11 rounded-lg bg-[#f1f9e6] text-[#86d61d] flex items-center justify-center shrink-0">
                  <component :is="iconMap[service.icon]" class="w-5 h-5" />
                </div>
                <h3 class="text-lg font-bold text-[#1a2b42]">{{ service.title }}</h3>
              </div>

              <p class="text-xs sm:text-[13px] text-[#5c6b7f] leading-relaxed mb-5">
                {{ service.description }}
              </p>

              <p class="text-xs font-semibold text-[#86d61d] mb-2.5">Key Outcomes:</p>
              <ul class="space-y-1.5 mb-6">
                <li
                  v-for="outcome in service.outcomes"
                  :key="outcome"
                  class="flex items-center gap-2 text-xs text-[#5c6b7f]"
                >
                  <span class="w-1.5 h-1.5 rounded-full bg-[#86d61d] shrink-0" />
                  <span>{{ outcome }}</span>
                </li>
              </ul>
            </div>

            <NuxtLink
              v-if="service.to"
              :to="service.to"
              class="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#86d61d] hover:bg-[#74bf14] text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              <span>{{ service.cta }}</span>
              <ArrowRight class="w-4 h-4" />
            </NuxtLink>
            <NuxtLink
              v-else
              to="/contact-me"
              class="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#86d61d] hover:bg-[#74bf14] text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              <span>{{ service.cta }}</span>
              <ArrowRight class="w-4 h-4" />
            </NuxtLink>
          </div>
        </div>

        <p class="text-center text-xs text-[#6c7a8c] mt-8">
          Every recommendation is tailored to your business goals, current online presence, competition, and customer
          journey. The objective is sustainable growth rather than quick wins.
        </p>

        <div class="flex justify-center mt-8">
          <button
            type="button"
            class="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-medium text-[#1a2b42] shadow-sm hover:border-[#86d61d] transition-colors"
            @click="showMoreServices = !showMoreServices"
          >
            <span>More Services</span>
            <ChevronDown class="w-4 h-4 transition-transform" :class="{ 'rotate-180': showMoreServices }" />
          </button>
        </div>

        <!-- Expandable More Services -->
        <div
          v-if="showMoreServices"
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto mt-6"
        >
          <NuxtLink
            v-for="extra in extraServices"
            :key="extra.title"
            :to="extra.to"
            class="flex items-center justify-between px-5 py-3 rounded-lg bg-white border border-slate-200/80 shadow-[0_2px_8px_rgba(15,23,42,0.03)] text-xs sm:text-[13px] font-medium text-[#1a2b42] hover:border-[#86d61d] transition-colors"
          >
            <span class="flex-1 text-center">{{ extra.title }}</span>
            <ExternalLink class="w-3.5 h-3.5 text-[#1a2b42] shrink-0 ml-2" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 6. MY PROVEN LOCAL GROWTH FRAMEWORK -->
    <section id="framework" class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-14">
          <h2 class="text-3xl sm:text-4xl font-bold text-[#1a2b42] tracking-tight">
            My Proven Local Growth Framework
          </h2>
        </div>

        <div class="relative">
          <!-- Connecting line on desktop -->
          <div class="hidden md:block absolute top-14 left-[12%] right-[12%] h-[1.5px] bg-[#86d61d]/60" />

          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
            <div
              v-for="step in growthFrameworkSteps"
              :key="step.title"
              class="flex flex-col items-center text-center px-2"
            >
              <div
                class="w-12 h-12 rounded-xl bg-slate-100 text-[#1a2b42] flex items-center justify-center mb-4 shadow-sm border border-white"
              >
                <component :is="iconMap[step.icon]" class="w-5 h-5" />
              </div>
              <h3 class="text-base font-bold text-[#1a2b42] mb-2">{{ step.title }}</h3>
              <p class="text-xs text-[#5c6b7f] leading-relaxed">{{ step.description }}</p>
            </div>
          </div>
        </div>

        <p class="text-center text-xs text-[#6c7a8c] mt-10">
          Digital growth is an ongoing process of research, implementation, measurement, and continuous improvement.
        </p>

        <div class="flex justify-center mt-8">
          <NuxtLink
            to="/contact-me"
            class="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-[#86d61d] text-[#86d61d] hover:bg-[#f1f9e6] text-xs sm:text-sm font-semibold transition-colors"
          >
            <span>See How the Audit Works</span>
            <ArrowRight class="w-4 h-4" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 7. SELECTED BUSINESS OUTCOMES -->
    <section id="outcomes" class="py-20 bg-[#f8fafc]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-12">
          <h2 class="text-3xl sm:text-4xl font-bold text-[#1a2b42] tracking-tight">
            Selected Business Outcomes
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-7">
          <div
            v-for="outcome in businessOutcomes"
            :key="outcome.city"
            class="bg-white rounded-2xl border border-slate-100 shadow-[0_4px_16px_rgba(15,23,42,0.04)] p-7 flex flex-col justify-between"
          >
            <div>
              <div class="flex items-center gap-3.5 mb-5">
                <div class="w-11 h-11 rounded-lg bg-[#86d61d] text-white flex items-center justify-center shrink-0">
                  <TrendingUp class="w-5 h-5" />
                </div>
                <div>
                  <h3 class="text-base font-bold text-[#1a2b42]">{{ outcome.city }}</h3>
                  <p class="text-xs text-[#5c6b7f]">{{ outcome.subtitle }}</p>
                </div>
              </div>

              <div class="space-y-2.5 text-xs text-[#5c6b7f] pb-4 border-b border-slate-100">
                <p><span class="font-bold italic text-[#1a2b42]">Challenge:</span> {{ outcome.challenge }}</p>
                <p><span class="font-bold italic text-[#1a2b42]">Solution:</span> {{ outcome.solution }}</p>
              </div>
            </div>

            <p class="pt-4 text-sm font-bold text-[#86d61d]">
              {{ outcome.result }}
            </p>
          </div>
        </div>

        <div class="flex justify-center mt-10">
          <a
            href="#services"
            class="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-[#86d61d] text-[#86d61d] hover:bg-[#f1f9e6] text-xs sm:text-sm font-semibold transition-colors"
          >
            <span>More Services</span>
            <ArrowRight class="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>

    <!-- 8. WHY BUSINESSES CHOOSE TO WORK WITH ME -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-14">
          <h2 class="text-3xl sm:text-4xl font-bold text-[#1a2b42] tracking-tight">
            Why Businesses Choose to Work With Me
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-10">
          <div v-for="item in whyChooseMe" :key="item.title" class="flex items-start gap-4">
            <div class="w-11 h-11 rounded-lg bg-[#f1f9e6] text-[#86d61d] flex items-center justify-center shrink-0">
              <component :is="iconMap[item.icon]" class="w-5 h-5" />
            </div>
            <div>
              <h3 class="text-sm sm:text-[15px] font-bold text-[#1a2b42] leading-snug mb-1.5">
                {{ item.title }}
              </h3>
              <p class="text-xs text-[#5c6b7f] leading-relaxed">
                {{ item.description }}
              </p>
            </div>
          </div>
        </div>

        <div class="flex justify-center mt-12">
          <NuxtLink
            to="/contact-me"
            class="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-[#86d61d] text-[#86d61d] hover:bg-[#f1f9e6] text-xs sm:text-sm font-semibold transition-colors"
          >
            <span>Book Strategy Audit</span>
            <ArrowRight class="w-4 h-4" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 9. HOW CUSTOMERS FIND YOUR BUSINESS ONLINE -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-4xl mx-auto mb-14">
          <h2 class="text-3xl sm:text-4xl font-bold text-[#1a2b42] tracking-tight">
            How Customers Find Your Business Online
          </h2>
          <p class="mt-3 text-xs sm:text-sm text-[#5c6b7f] leading-relaxed">
            Local SEO is not a single activity. It combines website quality, Google Business Profile optimisation,
            helpful content, reviews, and customer experience to support long-term visibility and qualified enquiries.
          </p>
        </div>

        <div class="relative">
          <div class="hidden md:block absolute top-14 left-[10%] right-[10%] h-[1.5px] bg-[#86d61d]/60" />

          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 relative z-10">
            <div
              v-for="step in customerJourneySteps"
              :key="step.title"
              class="flex flex-col items-center text-center"
            >
              <div
                class="w-12 h-12 rounded-xl bg-slate-100 text-[#1a2b42] flex items-center justify-center mb-3.5 shadow-sm border border-white"
              >
                <component :is="iconMap[step.icon]" class="w-5 h-5" />
              </div>
              <h3 class="text-sm font-bold text-[#1a2b42] leading-snug">{{ step.title }}</h3>
            </div>
          </div>
        </div>

        <p class="text-center text-xs text-[#6c7a8c] mt-10">
          Every stage influences the next. Improving only one part of the journey rarely produces the best long-term
          results.
        </p>
      </div>
    </section>

    <!-- 10. ABOUT RANU PATEL -->
    <section id="about" class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <!-- Left Text -->
          <div class="lg:col-span-7 space-y-4">
            <h2 class="text-3xl sm:text-4xl font-bold text-[#1a2b42] tracking-tight mb-2">
              About Ranu Patel
            </h2>

            <div class="space-y-3.5 text-xs sm:text-sm text-[#5c6b7f] leading-relaxed">
              <p>
                For over 16 years, I've worked with businesses to improve how they are discovered, understood, and
                chosen online.
              </p>
              <p>
                My work combines website strategy, Local SEO, Google Business Profile optimisation, WordPress
                development, conversion optimisation, and emerging AI search practices to help businesses build stronger
                digital foundations.
              </p>
              <p>
                Rather than focusing only on rankings, I believe successful digital strategies begin with understanding
                customer behaviour.
              </p>
              <p>
                When people search online, they aren't simply looking for keywords—they're looking for businesses they
                can trust.
              </p>
              <p>
                That is why my approach combines clear website messaging, helpful content, Local SEO, Google Business
                Profile optimisation, and user experience to support long-term business growth.
              </p>
              <p>
                Today I continue researching search behaviour, Google updates, AI-powered search experiences, and
                website strategy so I can provide practical recommendations based on observation rather than assumptions.
              </p>
              <p>
                Whether you're a consultant, doctor, lawyer, CA firm, manufacturer, or local business, my goal is
                simple:
              </p>
              <p>Help your business become easier to find, easier to trust, and easier to choose.</p>
            </div>

            <div class="flex flex-wrap items-center gap-3.5 pt-4">
              <a
                href="https://www.linkedin.com/in/rashi-ranu-patel/"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#86d61d] text-[#86d61d] hover:bg-[#f1f9e6] text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Connect on LinkedIn</span>
                <Linkedin class="w-4 h-4" />
              </a>
              <NuxtLink
                to="/contact-me"
                class="inline-flex items-center justify-center px-6 py-2.5 rounded-lg bg-[#86d61d] hover:bg-[#74bf14] text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                Upwork Profile
              </NuxtLink>
            </div>
          </div>

          <!-- Right Portrait -->
          <div class="lg:col-span-5 flex justify-center lg:justify-end">
            <div class="w-full max-w-[380px] rounded-2xl overflow-hidden shadow-lg border border-slate-100">
              <img
                src="/images/about-portrait.jpg"
                alt="Ranu Patel"
                class="w-full h-auto object-cover block"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 11. RESEARCH & PROFESSIONAL FOCUS -->
    <section class="py-16 bg-[#f8fafc] border-y border-slate-100">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl sm:text-4xl font-bold text-[#1a2b42] tracking-tight">
          Research &amp; Professional Focus
        </h2>
        <p class="mt-4 text-xs sm:text-sm text-[#5c6b7f] leading-relaxed">
          I regularly study changes in Google Search, Google Business Profile, AI-powered search experiences, website
          strategy, and user behaviour. These observations shape the recommendations and educational content shared on
          this website.
        </p>
        <div class="mt-5 flex flex-wrap justify-center gap-4 text-xs font-semibold">
          <NuxtLink to="/blog" class="text-[#86d61d] hover:underline">
            Explore Blog &amp; Research Guides →
          </NuxtLink>
          <NuxtLink
            to="/pretty-websites-killing-local-businesses-strategist-cure"
            class="text-[#1a2b42] hover:text-[#86d61d] transition-colors"
          >
            Why Pretty Websites Fail Local Businesses →
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 12. AREAS OF EXPERTISE -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10">
          <h2 class="text-3xl sm:text-4xl font-bold text-[#1a2b42] tracking-tight">Areas of Expertise</h2>
        </div>

        <div class="flex flex-wrap justify-center gap-4">
          <div
            v-for="skill in areasOfExpertise"
            :key="skill.label"
            class="bg-white rounded-xl border border-slate-100 shadow-[0_2px_10px_rgba(15,23,42,0.03)] px-6 py-4 flex flex-col items-center justify-center gap-2 w-full sm:w-auto sm:min-w-[200px] hover:border-[#86d61d]/50 transition-colors"
          >
            <component :is="iconMap[skill.icon]" class="w-5 h-5 text-[#86d61d]" />
            <span class="text-xs font-semibold text-[#475569]">{{ skill.label }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 14. WHAT CLIENTS SAY -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl sm:text-4xl font-bold text-[#1a2b42] tracking-tight">What Clients Say</h2>
        </div>

        <TestimonialsCarousel />
      </div>
    </section>

    <!-- 15. INDUSTRY-SPECIFIC QUESTIONS -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10">
          <h2 class="text-3xl sm:text-4xl font-bold text-[#1a2b42] tracking-tight">
            Industry-Specific Questions
          </h2>
        </div>

        <FaqAccordion :items="industryFaqs" />
      </div>
    </section>

    <!-- 16. FREQUENTLY ASKED QUESTIONS -->
    <section class="py-20 bg-[#f8fafc] pt-4">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10">
          <h2 class="text-3xl sm:text-4xl font-bold text-[#1a2b42] tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <FaqAccordion :items="generalFaqs" />
      </div>
    </section>

    <!-- 17. WHO I WORK BEST WITH -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10">
          <h2 class="text-3xl sm:text-4xl font-bold text-[#1a2b42] tracking-tight">Who I Work Best With</h2>
        </div>

        <div class="flex flex-wrap justify-center gap-3.5">
          <span
            v-for="item in whoIWorkBestWith"
            :key="item"
            class="px-5 sm:px-6 py-3 rounded-xl bg-white border border-slate-100 shadow-[0_2px_8px_rgba(15,23,42,0.03)] text-xs font-semibold text-[#475569] min-w-[120px] sm:min-w-[140px] text-center"
          >
            {{ item }}
          </span>
        </div>
      </div>
    </section>

    <!-- 18. RESEARCH, GUIDES & PRACTICAL INSIGHTS -->
    <BlogInsightsSection />

    <!-- 19. CONTACT SECTION -->
    <ContactSection />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  ArrowRight,
  Award,
  BarChart3,
  Building2,
  ChevronDown,
  Compass,
  Contact,
  ExternalLink,
  Flame,
  Globe,
  Layers,
  Layout,
  Linkedin,
  MapPin,
  Megaphone,
  MessageSquare,
  Monitor,
  MousePointerClick,
  Network,
  PhoneCall,
  RefreshCw,
  Search,
  SearchCheck,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Target,
  TrendingUp,
  Users
} from 'lucide-vue-next'

import {
  areasOfExpertise,
  businessOutcomes,
  clientBusinesses,
  customerJourneySteps,
  extraServices,
  generalFaqs,
  growthFrameworkSteps,
  industryFaqs,
  measurableOutcomes,
  recognitionBadges,
  strategicServices,
  whoIWorkBestWith,
  whyChooseMe
} from '~/data/homeData'

const showMoreServices = ref(false)

const iconMap: Record<string, any> = {
  award: Award,
  users: Users,
  barChart: BarChart3,
  search: Search,
  mapPin: MapPin,
  layout: Layout,
  flame: Flame,
  phoneCall: PhoneCall,
  target: Target,
  contact: Contact,
  mousePointer: MousePointerClick,
  compass: Compass,
  building: Building2,
  globe: Globe,
  searchCheck: SearchCheck,
  sliders: SlidersHorizontal,
  trendingUp: TrendingUp,
  layers: Layers,
  messageSquare: MessageSquare,
  refreshCw: RefreshCw,
  shieldCheck: ShieldCheck,
  monitor: Monitor,
  sparkles: Sparkles,
  network: Network,
  megaphone: Megaphone
}
</script>
