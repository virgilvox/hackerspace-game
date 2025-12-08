# Hackerspace Game - Expanded View Architecture Plan

## Overview
Instead of consolidating content, this plan breaks up each concept into multiple bite-sized views for better learning progression and mobile experience. Each view is focused on a single idea or interaction.

## Core Design Principles

### Bite-Sized Learning
- **One concept per view** - Never mix multiple ideas
- **Clear progression** - Each view builds on the previous
- **Immediate interaction** - Every view has something to do
- **Mobile-optimized** - Each view fits in one viewport

### View Types
1. **Hook View** - Pose a question or challenge
2. **Concept View** - Introduce one idea with visual
3. **Interactive View** - Hands-on exploration
4. **Pattern View** - Show emergent behaviors
5. **Sandbox View** - Free exploration with learned concepts

## Expanded Section Architecture (40+ Views)

### INTRODUCTION (3 views)
1. **Hero Hook** - Animated title with mini-demo
2. **The Question** - "Can you build a sustainable community?"
3. **What is a Hackerspace?** - Core definition with visual

### ARCHETYPES CHAPTER (6 views)
4. **Archetypes Intro** - "Every community has personalities"
5. **Meet the Builder** - Interactive character card
6. **Meet the Talker** - Interactive character card
7. **Meet the Lurker** - Interactive character card
8. **Meet Others** - Founder, Newbie, Drama cards
9. **Community Mix Simulator** - Balance different types
10. **Mix Insights** - What you discovered about balance

### DO-OCRACY CHAPTER (5 views)
11. **Do-ocracy Question** - "Who decides what gets done?"
12. **The Concept** - Authority through action visual
13. **Task Board Simulator** - Claim and complete tasks
14. **Watch It Break** - Failure mode #1: Vetocracy
15. **More Failures** - Glamour bias & irreversibility
16. **Do-ocracy Best Practices** - Solutions discovered

### TRUST CHAPTER (5 views)
17. **Trust Question** - "How does trust spread?"
18. **Trust as Currency** - Visual metaphor
19. **Network Builder** - Create connections
20. **Betrayal Simulator** - Watch ripple effects
21. **Trust Patterns** - Cliques, cascades, barriers
22. **Building Trust** - Best practices

### CONFLICT CHAPTER (6 views)
23. **Conflict Question** - "Not all conflict is bad?"
24. **Essential vs Inessential** - Visual comparison
25. **Scenario 1: Tool Hog** - Choose your response
26. **Scenario 2: Proposal Block** - Navigate disagreement
27. **Scenario 3: The Missing Stair** - Community dysfunction
28. **Conflict Resolution Matrix** - What works when

### GOVERNANCE CHAPTER (5 views)
29. **Governance Question** - "How should decisions be made?"
30. **Model 1: Consensus** - Try to get agreement
31. **Model 2: Board** - Structured decision making
32. **Model 3: Pure Do-ocracy** - Action-based authority
33. **Model 4: BDFL** - Benevolent dictator
34. **Governance Comparison** - Side-by-side tradeoffs

### LIFECYCLE CHAPTER (5 views)
35. **Lifecycle Question** - "Do all spaces follow a pattern?"
36. **Phase 1-2: Founding & Growth** - Interactive timeline
37. **Phase 3-4: Structure & Maturity** - Navigate challenges
38. **Phase 5-6: Crisis & Renewal** - Critical moments
39. **Burnout Prevention** - Identify warning signs
40. **Sustainability Strategies** - Long-term health

### SANDBOX CHAPTER (4 views)
41. **Sandbox Intro** - "Build your own space"
42. **Configuration Builder** - Set parameters
43. **Full Simulation** - Run your space
44. **Results & Insights** - Personalized feedback

### CONCLUSION (1 view)
45. **Key Takeaways** - Your journey summary

## Detailed View Specifications

### View Structure Template
```vue
<template>
  <section class="view">
    <div class="view-inner">
      <!-- Chapter indicator -->
      <div class="chapter-badge">CH 2 • VIEW 3 OF 6</div>

      <!-- Main content area -->
      <div class="content-zone">
        <!-- One primary element (text, visual, or simulation) -->
      </div>

      <!-- Interaction zone -->
      <div class="interaction-zone">
        <!-- One clear action or exploration -->
      </div>

      <!-- Progress indicator -->
      <div class="view-progress">
        <div class="progress-dots">
          <!-- Shows position within chapter -->
        </div>
      </div>

      <!-- Navigation -->
      <div class="view-nav">
        <button class="nav-prev">Back</button>
        <button class="nav-next">Continue</button>
      </div>
    </div>
  </section>
</template>
```

### Example: Breaking Up Archetypes

#### Original Structure (3 sections)
- Archetypes Explainer (wall of text)
- Archetypes Explorer (all 6 types)
- Mix Simulator (complex)

#### New Structure (6 views)
1. **Hook**: "Every space has these people..." (5 seconds)
2. **Builder Card**: Click to reveal traits (30 seconds)
3. **Talker Card**: Click to reveal traits (30 seconds)
4. **Lurker Card**: Click to reveal traits (30 seconds)
5. **Quick Gallery**: Swipe through remaining 3 (45 seconds)
6. **Mix Challenge**: "Find the healthy balance" (2 minutes)
7. **Insight**: "You discovered that..." (30 seconds)

### Example: Breaking Up Trust

#### Original Structure (3 sections)
- Trust Explainer (conceptual)
- Network Simulation (complex)
- Trust Patterns (text heavy)

#### New Structure (5 views)
1. **Hook**: "Watch trust spread..." (animation)
2. **Concept**: "Trust = currency" (visual metaphor)
3. **Build Network**: Add connections one by one
4. **Break Trust**: Trigger betrayal, see ripples
5. **Patterns**: Interactive pattern recognition
6. **Your Insights**: What patterns did you see?

## Navigation Patterns

### Linear Progression
- Default path through all views
- Can't skip ahead initially
- Unlocks free navigation after first completion

### Chapter Boundaries
- Clear visual breaks between chapters
- Chapter summary cards
- "Chapter Complete" celebrations

### Progress Tracking
```javascript
// Local storage for progress
const viewProgress = {
  completed: [1, 2, 3, ...],
  currentView: 15,
  chaptersUnlocked: ['intro', 'archetypes'],
  achievements: [],
  timeSpent: {}
}
```

### Mobile Navigation
- Swipe left/right between views
- Tap edges for prev/next
- Bottom progress dots
- Chapter menu in hamburger

## Visual Consistency

### View Heights
- Mobile: Exactly 100vh (100dvh)
- Tablet: Min-height 100vh
- Desktop: Min-height 100vh with centered content

### Content Zones
```css
.view-inner {
  max-width: 700px;
  margin: 0 auto;
  padding: 20px;
  display: grid;
  grid-template-rows: auto 1fr auto auto;
  gap: 20px;
  height: 100vh;
}

.content-zone {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.interaction-zone {
  min-height: 120px;
  /* Bottom sheet on mobile */
}
```

### Consistent Elements
- Chapter badge (top-left)
- Progress dots (bottom-center)
- Navigation buttons (bottom)
- Skip option (after 5 seconds)

## Implementation Strategy

### Phase 1: View Infrastructure
1. Create ViewManager component
2. Implement navigation system
3. Add progress tracking
4. Create view templates

### Phase 2: Content Migration
Break up existing sections:

**Archetypes (from 3 to 7 views)**
- Split explainer into intro + 4 character cards
- Keep simulator as is
- Add insights view

**Do-ocracy (from 3 to 6 views)**
- Split concept into question + visual
- Break failures into 3 separate views
- Keep simulator, add practices

**Trust (from 3 to 6 views)**
- Split explainer into question + concept
- Add network builder before simulator
- Split patterns into 2 views

**Conflict (from 3 to 6 views)**
- Split types explanation
- Break scenarios into individual views
- Add resolution matrix

**Governance (from 3 to 5 views)**
- Keep each model as separate view
- Add comparison view

**Lifecycle (from 3 to 5 views)**
- Split phases into 2-3 views
- Separate burnout prevention
- Add strategies view

### Phase 3: Interactions
- Add micro-interactions per view
- Implement swipe navigation
- Add haptic feedback
- Create transitions

### Phase 4: Polish
- Add achievement system
- Implement share functionality
- Create onboarding flow
- Add sound effects (optional)

## Benefits of This Approach

### Learning Advantages
- **Cognitive Load**: One concept at a time
- **Retention**: Spaced repetition through views
- **Engagement**: Constant interaction points
- **Progress**: Clear sense of advancement

### Mobile Advantages
- **Scrolling**: Minimal per view
- **Touch**: Optimized interactions
- **Loading**: Lighter per view
- **Battery**: Less processing per screen

### Development Advantages
- **Modularity**: Each view is independent
- **Testing**: Easier to test single concepts
- **Analytics**: Track engagement per view
- **A/B Testing**: Easy to swap view variations

## Migration Path

### From Current Structure
```
Current: 23 sections (complex)
↓
New: 45+ views (simple)
```

### Component Reuse
- Keep all simulation logic
- Break up text content
- Reuse visual components
- Add view wrapper

### Example Migration
```vue
<!-- OLD: Single complex section -->
<ArchetypesExplainer>
  <!-- 500 lines of mixed content -->
</ArchetypesExplainer>

<!-- NEW: Multiple simple views -->
<ArchetypesIntroView />      <!-- 50 lines -->
<BuilderCardView />          <!-- 80 lines -->
<TalkerCardView />           <!-- 80 lines -->
<LurkerCardView />           <!-- 80 lines -->
<OtherArchetypesView />      <!-- 100 lines -->
<MixSimulatorView />         <!-- 200 lines -->
<MixInsightsView />          <!-- 60 lines -->
```

## Success Metrics

### Engagement
- View completion rate >80%
- Average time per view: 30-60 seconds
- Chapter completion >60%
- Return visitor rate >40%

### Learning
- Concept retention >70%
- Pattern recognition >65%
- Can explain to others >50%

### Technical
- View load time <500ms
- Smooth transitions 60fps
- Touch response <50ms
- Works offline after first load

## Conclusion

By breaking content into 45+ bite-sized views instead of 23 complex sections, we create:
- **Better mobile experience** - One concept per screen
- **Improved learning** - Gradual complexity building
- **Higher engagement** - Constant progression feeling
- **Easier development** - Modular, testable components

Each view becomes a "learning moment" rather than a "learning session", making the entire experience more digestible and enjoyable.