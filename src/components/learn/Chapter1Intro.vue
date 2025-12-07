<template>
  <div class="chapter">
    <div class="chapter-header">
      <span class="chapter-number">Chapter 1</span>
      <h2 class="chapter-title">What is a Hackerspace?</h2>
    </div>

    <div class="prose">
      <p>
        A hackerspace is a community-operated workspace where people come together to share tools,
        knowledge, and projects. From 3D printers to laser cutters, soldering stations to sewing
        machines—these spaces are playgrounds for builders and thinkers.
      </p>

      <p>
        But here's the thing: <span class="highlight">hackerspaces aren't just about tools</span>.
        They're social experiments in self-governance. Most operate on principles radically different
        from traditional organizations.
      </p>

      <div class="quote-block">
        <p>
          "We had two rules: be excellent to each other and decide everything by consensus. We thought
          normal human interaction and common sense would solve all problems. Sadly, this was not true."
        </p>
        <cite>— Hackerspace Gent, Belgium</cite>
      </div>

      <p>
        This interactive guide will let you simulate and explore the dynamics that make or break these
        communities. You'll meet different types of members, see how trust forms and breaks, understand
        why "do-ocracy" works (until it doesn't), and learn what makes governance resilient.
      </p>

      <div class="interactive-section">
        <h3>Key Concepts You'll Explore</h3>

        <div class="concept-grid">
          <div class="concept-card">
            <h4 class="text-cyan-400">Do-ocracy</h4>
            <p>A governance model where authority comes from doing. The person who does the work makes the decisions.</p>
          </div>

          <div class="concept-card">
            <h4 class="text-orange-400">Trust Networks</h4>
            <p>How trust builds slowly and breaks quickly. One betrayal can cascade through the entire community.</p>
          </div>

          <div class="concept-card">
            <h4 class="text-purple-400">Member Archetypes</h4>
            <p>Recurring personality types that shape culture: builders, talkers, lurkers, and more.</p>
          </div>

          <div class="concept-card">
            <h4 class="text-yellow-400">Conflict Patterns</h4>
            <p>Essential vs inessential conflict. The "missing stair" problem. Why good intentions aren't enough.</p>
          </div>
        </div>
      </div>

      <p class="text-center text-lg text-gray-400 mt-8">
        Ready to meet the cast of characters?
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.chapter {
  @apply space-y-6;
}

.chapter-header {
  @apply mb-8;
}

.chapter-number {
  @apply font-mono text-sm text-orange-400 uppercase tracking-wider;
}

.chapter-title {
  @apply text-3xl font-bold text-cyan-400 mt-2;
}

.prose {
  @apply space-y-6 text-gray-300 leading-relaxed;
}

.prose p {
  @apply text-base;
}

.highlight {
  @apply text-orange-400 font-bold;
}

.quote-block {
  @apply border-l-4 border-purple-400 pl-6 my-8 italic text-gray-400;
}

.quote-block cite {
  @apply block mt-2 text-sm not-italic;
}

.interactive-section {
  @apply bg-dark-700 rounded-lg p-6 my-8;
}

.interactive-section h3 {
  @apply text-xl font-mono text-cyan-400 mb-4;
}

.concept-grid {
  @apply grid grid-cols-1 md:grid-cols-2 gap-4 mt-4;
}

.concept-card {
  @apply bg-dark-900 p-4 rounded;
}

.concept-card h4 {
  @apply font-mono text-sm mb-2;
}

.concept-card p {
  @apply text-xs text-gray-400;
}
</style>