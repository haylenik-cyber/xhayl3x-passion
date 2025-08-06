# Product Requirements Document: Passion's Xhayl3x

**Version:** 1.0  
**Author:** AI Senior Frontend Engineer

## 1. Introduction & Overview

### 1.1. Product Vision
Passion's Xhayl3x is a sophisticated, AI-powered communication assistant designed for couples and individuals navigating ethical non-monogamy (ENM) and the broader adult dating landscape. It serves as a strategic guide to help users communicate more effectively, confidently, and safely.

### 1.2. Problem Statement
Communicating desires, boundaries, and intentions on adult platforms can be challenging. Users often struggle with:
-   Crafting initial messages that are engaging and not generic.
-   Responding to messages in a way that aligns with their goals.
-   Articulating sensitive topics like boundaries or specific desires.
-   Vetting potential partners for compatibility and safety.
-   Handling awkward or uncomfortable social situations.

### 1.3. Solution
The AI Co-Pilot provides a suite of specialized tools that use the Google Gemini API to generate tailored communication prompts, conversation starters, and intimate games, empowering users to build healthier, more transparent connections.

## 2. Target Audience

The primary target audience consists of:
-   **Couples exploring ENM:** Need tools to manage communication with third parties, set boundaries, and explore their relationship dynamics.
-   **Individuals in the lifestyle:** Seeking to improve their communication skills and find compatible partners.
-   Users are assumed to be tech-savvy enough to use a modern web application and are looking for guidance rather than a prescriptive solution.
  
## 3. Goals & Objectives

-   **User Goal:** Enhance communication confidence and effectiveness in adult-oriented social interactions.
-   **Business Goal:** Provide a valuable, engaging, and safe tool that empowers users and showcases the capabilities of generative AI in a niche, high-value context.
-   **Success Metric:** High user engagement across the different tools, positive feedback on the quality of AI-generated suggestions.

## 4. Features & Functional Requirements

The application is a Single Page Application (SPA) with a tab-based navigation system.

### 4.1. Core AI Co-Pilot (Main Tabs)

#### 4.1.1. Outreach Generator
-   **User Story:** As a user, I want to create an interesting first message to a potential connection so that I can start a conversation successfully.
-   **Requirements:**
    -   Must have a textarea for the user to input details from a connection's profile.
    -   Must provide a selection of "tones" (e.g., Playful, Direct, Sensual).
    -   On clicking "Generate," the app shall call the Gemini API.
    -   The UI must display 3 distinct message suggestions in separate cards.
    -   Each suggestion card must have a "Copy" button.

#### 4.1.2. Response Optimizer
-   **User Story:** As a user, I have received a message and I want help crafting a reply that steers the conversation toward my goal.
-   **Requirements:**
    -   Must have a textarea for the user to paste the received message.
    -   Must have a text input for the user to state their conversational goal.
    -   Must provide the same tone selection as the Outreach Generator.
    -   On clicking "Generate," the app shall call the Gemini API.
    -   The UI must display 3 distinct response suggestions in separate cards with "Copy" functionality.

#### 4.1.3. Desire Articulator
-   **User Story:** As a user, I want to communicate a specific desire or boundary but I'm not sure how to phrase it well.
-   **Requirements:**
    -   Must have a textarea for the user to describe their desire or boundary.
    -   Must provide the same tone selection.
    -   On clicking "Generate," the app shall call the Gemini API.
    -   The UI must display 3 distinct phrasing suggestions in separate cards with "Copy" functionality.

### 4.2. Interactive & Utility Tools (Main Tabs)

#### 4.2.1. Truth or Dare
-   **User Story:** As a couple, we want a fun and intimate game to explore our connection and desires.
-   **Requirements:**
    -   The UI must first present a selection of "packs" with different themes/intensities (e.g., 'Whispers & Wonders', 'Spicy Secrets').
    -   After selecting a pack, the game interface must be displayed.
    -   The interface must have buttons to "Draw a Truth" or "Draw a Dare".
    -   Drawing a dare must trigger a "Mutual Consent" modal. Both partners must click a button to consent before the dare is revealed.
    -   The drawn truth or dare must be displayed on a large, clear "Game Card".
    -   A "Pass" button must be available, with a limited number of uses per game.
    -   A "Reset" button must be available to restart the game with the current pack.
    -   A "Change Pack" button must allow returning to the pack selection screen.

#### 4.2.2. Screening Questions
-   **User Story:** As a user, I want to ensure a potential connection is safe and compatible, so I need good questions to ask them.
-   **Requirements:**
    -   The UI must present a list of categories (e.g., Safety, Desire Alignment).
    -   The user must be able to select one or more categories.
    -   A "Generate Questions" button will take the selected categories and display a randomized list of 5 questions from the corresponding pools.
    -   Each question must be displayed in a card with a "Copy" button.

#### 4.2.3. Emergency Starter
-   **User Story:** As a user in an uncomfortable situation, I need quick, effective phrases to assert myself respectfully.
-   **Requirements:**
    -   The UI must have a dropdown/select menu with predefined scenarios (e.g., "Someone is being too pushy").
    -   The UI must have an optional textarea for the user to add more context.
    -   A "Generate Phrases" button will call the Gemini API.
    -   The UI will display 3 concise, assertive phrases as suggestions, each with a "Copy" button.

## 5. UI/UX Requirements

-   **Theme:** Dark, modern, and dramatic "Crimson & Charcoal" aesthetic. Colors: `#121212` (background), `#DC2626` (primary red), `#F5F5F5` (secondary white for contrast).
-   **Layout:** Responsive design that works on mobile, tablet, and desktop.
-   **Navigation:** A persistent, tab-like button group at the top of the main content area for switching between tools.
-   **Feedback:** The application must provide clear loading states (skeleton loaders) during API calls and display user-friendly error messages if an API call fails.
-   **Accessibility:** Buttons and inputs should be clearly labeled. Focus states should be visually apparent. ARIA attributes should be used where appropriate.

## 6. Technical Requirements

-   **Framework:** React v19+
-   **Language:** TypeScript
-   **Styling:** Tailwind CSS
-   **API:** Google Gemini API (`@google/genai` SDK). Model: `gemini-2.5-flash`.
-   **API Key:** The API key must be managed securely and accessed via `process.env.API_KEY`. The UI must never prompt for or store the key.
-   **State Management:** Component-level state (`useState`, `useCallback`) is sufficient. No complex global state manager is required.