# Character Counter app

A responsive, accessible-first character counter built with **React 19**, **TypeScript**, **Vite**, and **CSS Modules**. Analyze text in real time with detailed character, word, and sentence statistics, estimated reading time, and a visual breakdown of letter frequency.

The application features configurable character counting, optional character limits with contextual warnings, expandable letter-density visualizations, and a persistent light/dark theme.

This is a solution to the [Character counter challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/character-counter-znSgeWs_i6). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

![](./screenshot.jpg)

## Table of contents

- [Overview](#overview)
  - [Features](#features)
  - [Links](#links)
  - [Tech Stack](#tech-stack)
  - [Project Structure](#project-structure)
- [Responsive Design](#responsive-design)
- [Architecture and Implementation](#architecture-and-implementation)
  - [Component Based Design](#component-based-design)
  - [State Management](#state-management)
  - [Utility Functions](#utility-functions)
  - [Accessible First Development](#accessible-first-development)
  - [Theme System](#theme-system)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Author](#author)

## Overview

### Features

**Text Analysis**

- **Character count:** Displays the total number of characters in the input.
- **Exclude spaces:** Toggle whether whitespace is included in the character count.
- **Word count:** Calculates the number of words in the entered text.
- **Sentence count:** Estimates sentence totals using common sentence-ending punctuation.
- **Approximate reading time:** Estimates reading duration based on a reading speed of 200 words per minute. Text requiring less than one minute to read displays `<1 minute`.

**Character Limit**

- Optional character limit that can be enabled or disabled.
- Numeric character-limit input displayed only when the option is enabled.
- Dynamic warning when the character count exceeds the configured limit.
- Warning displays the number of characters over the limit.
- Text input remains unrestricted, allowing users to paste or enter text beyond the configured threshold.
- Visual error feedback highlights the textarea border and applies a subtle shadow when the limit is exceeded.

**Letter Density**

- Calculates the frequency of individual letters in the entered text.
- Normalizes letters to uppercase so uppercase and lowercase occurrences are counted together.
- Excludes spaces, numbers, and punctuation from letter-density calculations.
- Displays character frequency as horizontal bar graphs, with corresponding totals and percentages.
- Sorts results by frequency, with alphabetical ordering for characters with equal counts.
- Displays the five most frequent letters by default.
- Expandable **See more / See less** control reveals or collapses the remaining results.
- Displays an informative empty state when no letters are available.

**Light & Dark Themes**

- Supports both light and dark color schemes.
- Respects the operating system's preferred color scheme on first visit.
- Defaults to light mode when no preference is detected.
- Prioritizes a previously saved user selection over the operating system preference.
- Persists explicit theme selections using `localStorage`.
- Uses theme-specific site logos and sun/moon icons.
- Centralizes theme colors through CSS custom properties for consistent styling across components.

### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

### Tech stack

| Technology            | Purpose                                                   |
| --------------------- | --------------------------------------------------------- |
| React 19              | Component-based UI and application state                  |
| JavaScript (ES6+)     | Application logic and text-processing utilities           |
| Vite                  | Development server and production build tooling           |
| CSS3                  | Responsive layouts, component styling, and visual effects |
| CSS Modules           | Scoped, maintainable component styles                     |
| HTML5                 | Semantic markup and accessible form controls              |
| SVG                   | Scalable icons, logos, and decorative artwork             |
| Web Storage API       | Persistent theme preferences                              |
| CSS Custom Properties | Centralized light and dark theme variables                |

### Project Structure

The application follows a component-based architecture, separating reusable UI elements, text-processing utilities, and global styling.

```text
src/
├── assets/
│   └── images/
│
├── components/
│   ├── CharacterOptions/
│   │   ├── CharacterOptions.jsx
│   │   └── CharacterOptions.module.css
│   │
│   ├── Header/
│   │   ├── Header.jsx
│   │   └── Header.module.css
│   │
│   ├── LetterDensity/
│   │   ├── LetterDensity.jsx
│   │   └── LetterDensity.module.css
│   │
│   ├── LimitWarning/
│   │   ├── LimitWarning.jsx
│   │   └── LimitWarning.module.css
│   │
│   ├── TextInput/
│   │   ├── TextInput.jsx
│   │   └── TextInput.module.css
│   │
│   ├── TextStats/
│   │   ├── TextStats.jsx
│   │   └── TextStats.module.css
│   │
│   └── ThemeToggle/
│       ├── ThemeToggle.jsx
│       └── ThemeToggle.module.css
│
├── styles/
│   └── global.css
|
├── utils/
│   └── textUtils.js
│
├── App.jsx
├── App.module.css
└── main.jsx

index.html
package.json
```

Each component handles a focused part of the interface, with its own CSS Module to keep presentation styles isolated and maintainable.

Text-processing functions are centralized in `textUtils.js`, keeping calculation logic independent of the UI.

## Responsive Design

The web app uses responsive CSS layouts to maintain usability across desktop, tablet, and mobile screen sizes.

Particular attention is given to:

- Flexible text-input dimensions.
- Responsive statistics-card layouts.
- Readable letter-density rows and progress bars.
- Appropriately spaced controls and labels.
- Consistent typography and visual hierarchy.
- Usable theme and checkbox controls on smaller screens.

CSS Modules keep component-specific responsive rules organized alongside their respective styles.

## Architecture and Implementation

This relatively simple web app was a strong option to practice core React development, such as dealing with state, derived data, controlled inputs, component composition, conditional rendering, accessibility, and reusable logic.

**High Level Concepts**

- Components handle the UI
- Utility functions handle the text analysis
- State lives at the level where it is needed

Keep derived data out of state whenever possible - Core React concept

### Component-Based Design

The application is organized into focused, reusable components:

- **Header:** Displays the application branding and theme controls.
- **TextInput:** Provides the controlled textarea used to enter or paste text.
- **CharacterOptions:** Manages the exclude-spaces and character-limit controls.
- **LimitWarning:** Communicates character-limit violations.
- **TextStats:** Displays the primary text statistics and estimated reading time.
- **LetterDensity:** Visualizes letter frequency and manages the expandable results list.
- **ThemeToggle:** Provides the interface for switching between light and dark modes.

### State Management

Application state is kept intentionally straightforward, using React's `useState` hook and controlled form elements.

The primary application state includes:

- `text` – The current textarea content.
- `excludeSpaces` – Whether whitespace should be excluded from the character count.
- `hasCharacterLimit` – Whether character-limit functionality is enabled.
- `characterLimit` – The user's configured character threshold.
- `theme` – The currently selected visual theme.

The textarea and option inputs are controlled components, with their values driven by React state and updated through event handlers.

Calculated values are derived from state wherever possible, avoiding excessive individual state variables.

For example:

- Character count is derived from the text and the exclude-spaces setting.
- Word and sentence counts are derived from the text.
- Reading time is derived from the word count.
- Letter density is derived from the frequency of individual letters.
- Character-limit status is derived from the character count and configured limit.

This avoids redundant pieces of state, reduces synchronization or state drift issues, and presents a more simplified code structure.

The Letter Density component maintains its own local state to handle expanding and collapsing the list since this is strictly a presentational concern and no other component requires the toggle state.

### Utility Functions

Text analysis is separated from the React components through reusable utility functions in `textUtils.js`.

These functions handle:

- Character counting with optional whitespace exclusion.
- Word counting using whitespace-separated tokens.
- Sentence counting using common sentence-ending punctuation.
- Approximate reading-time calculations.
- Letter-frequency calculations and percentage distributions.

Keeping these operations outside the component tree makes the calculations easier to maintain, reuse, and test independently.

### Accessible-First Development

Accessibility features and usability were a focus throughout the development process rather than a set of fixes bolted on at the end.

Key implementation considerations include:

- Semantic HTML elements and appropriately associated form labels.
- Native, keyboard-operable form controls.
- Custom-styled checkboxes that preserve native checkbox behavior.
- Visible keyboard focus indicators using `:focus-visible`.
- Accessible button names and state communication through ARIA attributes.
- An `aria-expanded` attribute on the Letter Density expansion control.
- A dynamically announced character-limit warning using `role="alert"`.
- Strong visual contrast across interface elements and theme variations, meeting WCAG 2.1 AA or above standards.
- Responsive layouts that support different viewport sizes.

The custom checkbox styling uses CSS to control its appearance while retaining the underlying native input, including keyboard interaction and checked-state semantics.

The character-limit feature also prioritizes usability: exceeding the configured limit triggers a warning rather than preventing text entry or restricting pasted content.

### Theme System

The theme implementation combines React state, CSS custom properties, the browser's `matchMedia` API, and `localStorage`.

Theme initialization follows a defined priority:

1. Check `localStorage` for a previously saved user preference.
2. If no saved selection exists, check the operating system's preferred color scheme using `prefers-color-scheme`.
3. Default to light mode if neither preference is available.

The initial theme is applied to the root HTML element through a `data-theme` attribute. An initialization script in `index.html` runs before the React application renders, helping prevent an unwanted flash of the default theme.

Once the application is running, the React theme state controls the toggle and corresponding visual assets. User selections update the root theme attribute and are saved to `localStorage` for subsequent visits.

CSS custom properties centralize the color palette and simplify the theme switching process.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (a current LTS release recommended)
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/your-username/character-counter.git
```

Navigate into the project directory:

```bash
cd character-counter
```

Install dependencies:

```bash
npm install
```

**Run Locally**

Start the Vite development server:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

**Production Build**

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Author

- Website - [Matt Pahuta](https://www.mattpahuta.dev)
- LinkedIn - [Matt Pahuta](https://www.linkedin.com/in/mattpahuta)
- Frontend Mentor - [@mattpahuta](https://www.frontendmentor.io/profile/MattPahuta)
