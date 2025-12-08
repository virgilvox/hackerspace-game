<template>
  <section class="section">
    <div class="section-inner">
      <div class="chapter-header">
        <div class="chapter-num">
          <Icon name="hash" :size="18" />
          <span>CHAPTER 1</span>
        </div>
        <h2 class="chapter-title">What is a Hackerspace?</h2>
      </div>

      <div class="content">
        <p>
          A hackerspace is a <span class="highlight">community-operated workspace</span>
          where people share tools, knowledge, and projects. From 3D printers to laser
          cutters, soldering stations to sewing machines—these are playgrounds for builders.
        </p>

        <p>
          But hackerspaces aren't just about tools. They're
          <span class="highlight">social experiments in self-governance</span>.
          Most operate on principles radically different from traditional organizations.
        </p>

        <div class="quote">
          "We had two rules: be excellent to each other and decide everything by consensus.
          We thought common sense would solve all problems. Sadly, this was not true."
          <cite>— Hackerspace Gent, Belgium</cite>
        </div>

        <div class="explain">
          <div class="explain-title">
            <Icon name="book-open" :size="18" />
            <span>What you'll learn</span>
          </div>
          <ul class="learn-list">
            <li>Member archetypes & community dynamics</li>
            <li>Do-ocracy: who does, decides</li>
            <li>Trust networks & betrayal cascades</li>
            <li>Conflict resolution patterns</li>
            <li>Governance tradeoffs</li>
            <li>The hackerspace lifecycle</li>
          </ul>
        </div>
      </div>

      <button class="next-section" @click="scrollToNext">
        <span>Continue</span>
        <Icon name="arrow-right" :size="18" />
        <span>Meet the Archetypes</span>
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import Icon from '@/components/ui/Icon.vue'

const scrollToNext = () => {
  const nextSection = document.querySelector('.section:nth-of-type(3)')
  nextSection?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<style scoped>
.section {
  min-height: 100vh;
  min-height: 100dvh;
  scroll-snap-align: start;
  display: flex;
  flex-direction: column;
  padding: 20px;
  position: relative;
}

.section-inner {
  max-width: 700px;
  margin: 0 auto;
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.chapter-header {
  margin-bottom: 20px;
  padding-top: 8px;
}

.chapter-num {
  font-family: 'Space Mono', monospace;
  font-size: 0.7rem;
  color: var(--accent-orange);
  text-transform: uppercase;
  letter-spacing: 3px;
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.chapter-title {
  font-size: clamp(1.4rem, 5vw, 1.9rem);
  color: var(--accent);
  line-height: 1.2;
}

.content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 600px;
}

p {
  margin-bottom: 16px;
  line-height: 1.7;
}

.highlight {
  color: var(--accent-orange);
  font-weight: 600;
}

.quote {
  border-left: 3px solid var(--accent-purple);
  padding: 14px 18px;
  margin: 20px 0;
  background: var(--bg-card);
  font-style: italic;
  color: var(--text-dim);
  font-size: 0.92rem;
  border-radius: 0 6px 6px 0;
}

.quote cite {
  display: block;
  margin-top: 8px;
  font-style: normal;
  font-size: 0.8rem;
}

.explain {
  background: var(--bg-elevated);
  border-radius: 6px;
  padding: 14px;
  margin: 20px 0;
  font-size: 0.88rem;
  border-left: 3px solid var(--accent);
}

.explain-title {
  font-family: 'Space Mono', monospace;
  font-weight: 600;
  color: var(--accent);
  margin-bottom: 10px;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.learn-list {
  margin: 0;
  padding-left: 20px;
  color: var(--text-dim);
}

.learn-list li {
  margin-bottom: 4px;
}

.next-section {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  margin-top: 14px;
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 0.85rem;
  color: var(--text-dim);
  font-family: 'Space Mono', monospace;
  width: 100%;
  max-width: 400px;
  margin-left: auto;
  margin-right: auto;
}

.next-section:hover {
  background: var(--accent-orange);
  color: var(--bg);
  border-color: var(--accent-orange);
}

@media (max-width: 768px) {
  .section-inner {
    padding: 0 10px;
  }
}
</style>