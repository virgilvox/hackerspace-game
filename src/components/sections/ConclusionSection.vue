<template>
  <section class="section conclusion">
    <div class="section-inner">
      <!-- Header -->
      <div class="conclusion-header">
        <Icon name="flag" :size="32" />
        <h2>What You've Learned</h2>
      </div>

      <!-- Key Takeaways - Condensed -->
      <div class="takeaways-grid">
        <div class="takeaway-mini">
          <Icon name="users" :size="20" />
          <p>Every member type brings value. Balance is key.</p>
        </div>

        <div class="takeaway-mini">
          <Icon name="wrench" :size="20" />
          <p>Do-ocracy creates momentum but needs structure.</p>
        </div>

        <div class="takeaway-mini">
          <Icon name="shield" :size="20" />
          <p>Trust is fragile. One betrayal can cascade.</p>
        </div>

        <div class="takeaway-mini">
          <Icon name="git-branch" :size="20" />
          <p>No governance model is perfect. Choose wisely.</p>
        </div>

        <div class="takeaway-mini">
          <Icon name="refresh-cw" :size="20" />
          <p>The cycle is natural. Plan for the dip.</p>
        </div>

        <div class="takeaway-mini">
          <Icon name="heart" :size="20" />
          <p>Culture prevents more problems than rules fix.</p>
        </div>
      </div>

      <!-- Final Quote -->
      <div class="final-quote">
        <p>
          "The hackerspace is not the tools or the space.
          It's the community—messy, brilliant, and worth fighting for."
        </p>
        <cite>— Every Founder, Eventually</cite>
      </div>

      <!-- Call to Action -->
      <div class="cta-section">
        <h3>Ready to Build?</h3>
        <div class="cta-buttons">
          <button class="btn accent" @click="scrollToTop">
            <Icon name="rotate-ccw" :size="16" />
            Play Again
          </button>
          <a href="https://wiki.hackerspaces.org" target="_blank" rel="noopener" class="btn secondary">
            <Icon name="external-link" :size="16" />
            Find a Space
          </a>
        </div>
      </div>

      <!-- Minimal Credits -->
      <div class="credits">
        Built with insights from hackerspaces worldwide
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import Icon from '@/components/ui/Icon.vue'

function scrollToTop() {
  const container = document.querySelector('.sections-container')
  if (container) {
    container.scrollTo({ top: 0, behavior: 'smooth' })
  }
}
</script>

<style scoped>
.conclusion {
  background: linear-gradient(180deg, var(--bg) 0%, rgba(0, 212, 170, 0.05) 100%);
}

.section-inner {
  max-height: 100vh;
  overflow-y: auto;
  padding: 2rem 0;
}

.conclusion-header {
  text-align: center;
  margin-bottom: 2rem;
}

.conclusion-header h2 {
  font-size: 2rem;
  background: linear-gradient(135deg, var(--accent), var(--accent-cyan));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0.5rem 0 0 0;
}

/* Condensed Takeaways */
.takeaways-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.takeaway-mini {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  background: var(--bg-card);
  border-left: 3px solid var(--accent);
  border-radius: 4px;
}

.takeaway-mini p {
  margin: 0;
  color: var(--text-secondary);
  font-size: 0.9rem;
  line-height: 1.4;
}

/* Quote */
.final-quote {
  background: var(--bg-card);
  border-left: 4px solid var(--accent);
  padding: 1.5rem;
  border-radius: 4px;
  margin: 2rem 0;
  text-align: center;
}

.final-quote p {
  margin: 0 0 0.5rem 0;
  font-size: 1.1rem;
  line-height: 1.6;
  color: var(--text-secondary);
  font-style: italic;
}

.final-quote cite {
  display: block;
  color: var(--text-dim);
  font-size: 0.85rem;
}

/* CTA */
.cta-section {
  text-align: center;
  padding: 2rem;
  background: var(--bg-card);
  border: 2px solid var(--accent);
  border-radius: 8px;
  margin: 2rem 0;
}

.cta-section h3 {
  margin: 0 0 1rem 0;
  color: var(--accent);
  font-size: 1.5rem;
}

.cta-buttons {
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
}

/* Credits */
.credits {
  text-align: center;
  padding: 1rem;
  color: var(--text-dim);
  font-size: 0.8rem;
  border-top: 1px solid var(--border);
  margin-top: 2rem;
}

/* Mobile */
@media (max-width: 768px) {
  .conclusion-header h2 {
    font-size: 1.5rem;
  }

  .takeaways-grid {
    grid-template-columns: 1fr;
  }

  .takeaway-mini {
    padding: 0.75rem;
  }

  .final-quote {
    padding: 1rem;
  }

  .final-quote p {
    font-size: 1rem;
  }

  .cta-section {
    padding: 1.5rem 1rem;
  }

  .cta-buttons {
    flex-direction: column;
  }

  .btn {
    width: 100%;
  }
}
</style>