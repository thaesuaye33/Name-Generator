# Business Requirements Document (BRD)

## Project Name

Seoul Persona (Working Title)\
AI Korean Name Generator for K‑Pop Fans

------------------------------------------------------------------------

# 1. Project Overview

## 1.1 Purpose

Seoul Persona is a fun and interactive web application that generates
personalized Korean names based on a user's personality, preferences,
and aesthetic choices.

The application targets teenagers and K‑Pop fans who want to explore a
Korean identity for entertainment and social sharing.

The system will generate: - Korean name (Hangul) - Romanized spelling -
Meaning explanation - Personality match explanation - Optional K‑Pop
stage name - Optional K‑Drama character name

Results will be presented as a **shareable aesthetic identity card**.

------------------------------------------------------------------------

## 1.2 Product Vision

Create a viral identity experience where users can discover:

> "What would my Korean name be if I were in a K‑Drama or K‑Pop group?"

The product should feel like a **personality experience**, not just a
technical generator.

------------------------------------------------------------------------

## 1.3 Target Audience

### Primary Audience

-   Teenagers (13‑19)
-   K‑Pop Fans
-   K‑Drama Fans
-   Social media users

### Secondary Audience

-   Korean culture enthusiasts
-   People learning Korean
-   Casual entertainment users

------------------------------------------------------------------------

# 2. Goals and Objectives

## 2.1 Business Goals

-   Build a viral entertainment web app
-   Encourage social sharing
-   Increase repeat usage
-   Grow community engagement

## 2.2 Product Goals

The product should:

1.  Generate personalized Korean names
2.  Provide entertaining explanations
3.  Produce aesthetic result cards
4.  Encourage social sharing
5.  Offer multiple identity types

## 2.3 Success Metrics

  Metric                 Target
  ---------------------- -------------
  User completion rate   \>70%
  Average session time   \>2 minutes
  Share rate             \>20%
  Return users           \>15%

------------------------------------------------------------------------

# 3. Scope

## 3.1 In Scope (MVP)

The MVP includes:

-   Personality quiz
-   Korean name generation
-   Hangul display
-   Romanization
-   Meaning explanation
-   Stage name generator
-   K‑Drama name generator
-   Shareable result card
-   Mobile‑friendly UI

## 3.2 Out of Scope (Future)

Future features may include:

-   Friend compatibility generator
-   Couple name generator
-   Idol group generator
-   Voice pronunciation
-   User accounts
-   Saved name history
-   Premium themes

------------------------------------------------------------------------

# 4. User Journey

## Step 1 --- Landing Page

Headline:

Discover Your Korean Name & K‑Pop Persona

CTA: Start Quiz

------------------------------------------------------------------------

## Step 2 --- Personality Quiz

Users answer a short interactive quiz.

Example questions:

  Question             Input Type
  -------------------- -----------------------
  Birthdate            Calendar Date Picker
  Favorite color       Color chips
  Favorite season      Dropdown
  Personality traits   Multi‑select chips
  Favorite vibe        Visual card selection
  K‑pop concept        Visual card selection

------------------------------------------------------------------------

## Step 3 --- Name Generation

The system processes answers and generates:

-   Korean name
-   Hangul spelling
-   Romanized spelling
-   Meaning explanation
-   Personality match story

------------------------------------------------------------------------

## Step 4 --- Results Page

Displayed outputs:

### Main Result

Example:

Minji (민지)

Meaning: brightness and wisdom

Why it suits you: Your answers show cheerful confidence and stylish
charm.

### Alternative Results

Users also receive:

K‑Pop Stage Name\
K‑Drama Character Name

### Share Card

Card contains: - Korean name - Hangul - Meaning - Personality tags -
Color theme

Buttons: - Download - Share - Generate again

------------------------------------------------------------------------

# 5. Functional Requirements

## 5.1 Quiz System

The system must allow users to answer personality questions via
structured UI components.

Requirements: - Multi‑step quiz interface - Mobile‑optimized layout -
Tap‑based selections

------------------------------------------------------------------------

## 5.2 Smart Input UX Requirement

To minimize repetitive typing and improve usability, the system must
prioritize structured inputs.

Manual typing should be minimized wherever possible.

### Required Input Components

  Field                   Input Method
  ----------------------- ----------------------
  Birthdate               Calendar Date Picker
  Age                     Auto calculated
  Gender preference       Dropdown
  Favorite color          Color chips
  Favorite season         Dropdown
  Personality traits      Multi‑select chips
  K‑Pop aesthetic         Visual cards
  Desired vibe            Selectable chips
  Country / region        Dropdown
  Name style preference   Dropdown

### Optional Manual Input

Manual text fields should be limited to:

-   Nickname or first name
-   Optional note for preference

------------------------------------------------------------------------

## 5.3 Name Generation Engine

The system must generate Korean names based on:

-   Personality traits
-   Style preferences
-   Gender preference (optional)
-   Aesthetic vibe

The engine combines:

-   Korean name database
-   Weighted syllable combinations
-   AI generated explanation

------------------------------------------------------------------------

## 5.4 Korean Name Output

The system must display:

  Field          Description
  -------------- -------------------------
  Hangul         Korean script
  Romanization   Latin spelling
  Meaning        Cultural interpretation
  Explanation    Personality match

------------------------------------------------------------------------

## 5.5 Multiple Identity Results

The system must generate:

1.  Everyday Korean name
2.  K‑Pop stage name
3.  K‑Drama character name

------------------------------------------------------------------------

## 5.6 Result Card Generator

The system must create a shareable card containing:

-   Korean name
-   Hangul
-   Meaning
-   Personality tags
-   Visual theme

------------------------------------------------------------------------

## 5.7 Social Sharing

Users must be able to:

-   Download result card
-   Share to social media
-   Copy result text

------------------------------------------------------------------------

# 6. Non‑Functional Requirements

## Performance

Page load time must be under 3 seconds.

## Mobile Optimization

UI must support:

-   Mobile devices
-   Tablets
-   Desktop browsers

## Usability

Quiz completion time should be under 1 minute.

## Accessibility

Interface must be:

-   Simple
-   Youth friendly
-   Easy to navigate

------------------------------------------------------------------------

# 7. System Architecture (High Level)

## Frontend

Suggested stack:

-   Next.js
-   React
-   Tailwind CSS

## Backend

Suggested stack:

-   Node.js
-   Serverless functions

## AI Integration

AI generates:

-   Meaning descriptions
-   Personality match explanations
-   K‑Pop style narrative

------------------------------------------------------------------------

# 8. UI / UX Principles

The UI must feel:

-   Fun
-   Youthful
-   Shareable
-   Aesthetic

Recommended visual style:

-   Pastel gradients
-   Soft neon highlights
-   K‑Pop inspired themes
-   Animated transitions

------------------------------------------------------------------------

# 9. MVP Development Estimate

  Phase                  Duration
  ---------------------- ----------
  Planning               1 day
  UI Design              2 days
  Frontend Development   3 days
  Backend Logic          2 days
  Testing                1 day

Total Estimated Duration: **\~9 Days (AI‑assisted development)**

------------------------------------------------------------------------

# 10. Future Expansion

Potential future features:

### Social Features

-   Friend compatibility
-   Group name generator

### Advanced Features

-   Korean pronunciation audio
-   AI explanation video

### Community Features

-   Save profiles
-   Share identity pages
-   Idol group simulator

------------------------------------------------------------------------

# 11. Risks

  Risk                 Mitigation
  -------------------- --------------------------------
  Names feel random    Improve name weighting logic
  Users abandon quiz   Keep quiz short
  Low sharing rate     Improve result card aesthetics

------------------------------------------------------------------------

# 12. Summary

Seoul Persona is a personality‑based Korean name generator designed for
teenagers and K‑Pop fans.

The product focuses on:

-   Personalization
-   Entertainment
-   Aesthetic identity
-   Social shareability

The MVP will deliver a fast, engaging experience that encourages viral
sharing and repeat usage.
