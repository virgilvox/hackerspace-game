# Vue Site Redesign - Comprehensive Plan

## Design Analysis

### Secondary.html (Design Reference)
**Strengths:**
- Clean viewport snap scrolling (scroll-snap-type: y mandatory)
- Modular simulation boxes with clear visual hierarchy
- Minimal, focused sections - one concept per viewport
- Clean typography: Space Mono + Libre Baskerville
- Dark theme with grid background pattern
- Icon-based UI using Lucide icons (NO EMOJIS)
- Clear visual feedback and state indicators
- Mobile-responsive with progressive disclosure

**Key Design Elements:**
- Section-based navigation with dots
- Simulation containers with dark backgrounds
- Stats grids showing key metrics
- Control groups with sliders and buttons
- Event logs for real-time feedback
- Insight boxes for key learnings
- Pattern cards for concepts

### Base.html (Content Source)
**Complete Content Inventory:**
1. **Hero** - Title + subtitle + start button
2. **Chapter 1: What is a Hackerspace?** - Introduction and overview
3. **Chapter 2: The Archetypes** - 6 member types with detailed descriptions
4. **Chapter 3: Do-ocracy** - Governance concept + failure modes
5. **Chapter 4: Trust Economy** - Trust networks and patterns
6. **Chapter 5: Conflict** - Essential vs inessential conflict + missing stair
7. **Chapter 6: Governance Models** - 4 models comparison
8. **Chapter 7: Sustainability Cycle** - Lifecycle phases + burnout spiral
9. **Chapter 8: Sandbox** - Full configurable simulation
10. **Conclusion** - Key learnings and takeaways

**Key Simulations to Port:**
- Community mix (archetype balance)
- Do-ocracy task board
- Trust network visualization
- Conflict scenarios (interactive)
- Governance voting simulation
- Lifecycle phases
- Full sandbox

## Nicky Case Design Patterns

### Core Principles:
1. **Explorable Explanations** - Learn by doing, not reading
2. **Progressive Disclosure** - Start simple, add complexity
3. **Immediate Feedback** - Every action has visible result
4. **Playful Interaction** - Make learning feel like play
5. **Visual Metaphors** - Complex concepts as simple visuals
6. **Emotional Design** - Create feelings, not just understanding

### Implementation Strategy:
- Break long text into bite-sized explainers
- Add interactions before/after each concept
- Show "best configuration" after each simulation
- Use visual feedback for all state changes
- Create clear cause-effect relationships

## Content Structure Plan

### Section Breakdown:
1. **Hero** (full viewport)
   - Title animation
   - Engaging subtitle
   - Start journey button

2. **What is a Hackerspace?** (2 viewports)
   - Part A: Core concept explainer
   - Part B: Key principles visualization

3. **The Archetypes** (3 viewports)
   - Part A: Introduction to member types
   - Part B: Interactive archetype explorer
   - Part C: Community mix simulator with best config demo

4. **Do-ocracy** (3 viewports)
   - Part A: Concept explainer
   - Part B: Task board simulation
   - Part C: Failure modes + best practices

5. **Trust Economy** (3 viewports)
   - Part A: Trust concept explainer
   - Part B: Network visualization
   - Part C: Trust patterns + best config

6. **Conflict** (3 viewports)
   - Part A: Essential vs inessential
   - Part B: Scenario simulator
   - Part C: Missing stair concept + solutions

7. **Governance** (3 viewports)
   - Part A: Models overview
   - Part B: Voting simulation
   - Part C: Tradeoffs + best config

8. **Sustainability** (3 viewports)
   - Part A: Lifecycle graph visualization
   - Part B: Phase explorer
   - Part C: Burnout prevention + best practices

9. **Your Space** (2 viewports)
   - Part A: Configuration builder
   - Part B: Live simulation sandbox

10. **Conclusion** (1 viewport)
    - Key takeaways
    - Call to action

## Technical Implementation

### Core Vue Components Needed:
```
/components/
  /sections/
    HeroSection.vue
    IntroSection.vue
    ArchetypeSection.vue
    DoocracySection.vue
    TrustSection.vue
    ConflictSection.vue
    GovernanceSection.vue
    SustainabilitySection.vue
    SandboxSection.vue
    ConclusionSection.vue
  /simulations/
    CommunityMix.vue
    TaskBoard.vue
    TrustNetwork.vue
    ConflictScenario.vue
    GovernanceVote.vue
    LifecycleGraph.vue
    FullSandbox.vue
  /ui/
    SimulationBox.vue
    StatsGrid.vue
    EventLog.vue
    InsightBox.vue
    PatternCard.vue
    ExplainerBox.vue
    BestConfigDemo.vue
  /icons/
    (Lucide icon components)
```

### Styling Strategy:
- Use CSS modules or scoped styles
- Implement CSS custom properties for theming
- Create utility classes for common patterns
- Ensure mobile-first responsive design

### State Management:
- Use Vue 3 Composition API
- Create composables for simulation logic
- Implement reactive state for all simulations
- Add localStorage for progress tracking

## Icon Replacement Map
- 🔧 → wrench icon
- 💬 → message-circle icon
- 👀 → eye icon
- ⭐ → star icon
- 🌱 → sprout icon
- 🔥 → flame icon
- ❤️ → heart icon
- 🏗️ → building icon
- 🚀 → rocket icon
- 💡 → lightbulb icon
- ⚡ → zap icon
- 📈 → trending-up icon
- 🗳️ → vote icon
- ▶ → play icon
- ⏸ → pause icon
- ↺ → rotate-ccw icon

## Best Configuration Demonstrations

After each simulation, show optimal settings:

1. **Community Mix**: 40% builders, 20% talkers, 35% lurkers, 5% drama
2. **Do-ocracy**: Task assignment with accountability tracking
3. **Trust**: High initial trust with clear violation consequences
4. **Conflict**: Early intervention with clear protocols
5. **Governance**: Board + do-ocracy hybrid for most scales
6. **Sustainability**: Distributed leadership with succession planning

## Migration Steps

1. Clear existing Vue site content
2. Set up new component structure
3. Implement viewport snap scrolling
4. Create base layout with navigation dots
5. Build section components one by one
6. Port simulations with enhanced interactivity
7. Add best configuration demos
8. Implement icon system (no emojis)
9. Add progressive disclosure animations
10. Test on multiple devices
11. Optimize performance

## Key Improvements Over Original

1. **Better content flow** - Smaller chunks, clearer progression
2. **Enhanced simulations** - More interactive, clearer feedback
3. **Best practices** - Show optimal configurations after exploration
4. **No emojis** - Professional icon-based design
5. **Mobile-first** - Better touch interactions and responsive layout
6. **Accessibility** - Keyboard navigation, screen reader support
7. **Performance** - Vue 3 optimizations, lazy loading