<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { PRINCIPLES, SPECS } from '@/data/about';
</script>

<template>
  <section class="about-info">
	<he-back-link></he-back-link>

    <header class="about-info__header">
      <p class="about-info__eyebrow">HEESU ELECTRONICS · MANIFESTO (2026)</p>
      <h1 class="about-info__title">Making technology feel human again.</h1>
    </header>

    <div class="about-info__grid">
      <div class="about-info__story">
		<he-section-label label="PHILOSOPHY"></he-section-label>
        <p class="about-info__lead">
          Heesu Electronics was founded on a simple conviction: modern personal hardware has
          become too loud, too opaque, and overly complicated.
        </p>
        <p class="about-info__body">
          We design everyday tools—earphones, smartphones, tablets, and laptops—with industrial
          clarity and tactile honesty. Every chamfer, glyph indicator, and interface state is
          engineered to feel intuitive from the first touch.
        </p>

        <router-link to="/" class="about-info__cta">EXPLORE HARDWARE LINEUP ↗</router-link>
      </div>

      <aside class="about-info__specs">
		<he-section-label label="STUDIO TELEMETRY"></he-section-label>
        <dl class="about-info__list">
          <div v-for="item in SPECS" :key="item.label" class="about-info__row">
            <dt class="about-info__dt">{{ item.label }}</dt>
            <dd class="about-info__dd">{{ item.value }}</dd>
          </div>
        </dl>
      </aside>
    </div>

    <div class="about-info__principles">
      <article
        v-for="principle in PRINCIPLES"
        :key="principle.code"
        class="about-info__card"
      >
		<he-index-code :code="principle.code" class="about-info__code"></he-index-code>
        <h2 class="about-info__card-title">{{ principle.title }}</h2>
        <p class="about-info__card-desc">{{ principle.description }}</p>
      </article>
    </div>
  </section>
</template>
