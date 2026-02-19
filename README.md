React Component Library - Front-end Test Assessment
Overview

This project is a React component library built as a part of a front-end JS engineer test assessment.
It includes three reusable UI components with different states and props, displayed in Storybook with visual variations.

Goal

Create a Storybook-based UI component system including:

Input component (multi-type, password visibility toggle, clearable)

Toast notification component

Sidebar Menu with nested items and sliding animation

Steps Implemented
1. Initialize React Project with Storybook

Project created using Vite + React + TypeScript

Storybook initialized with npx storybook init

No external component libraries used

Functional components with hooks and strict TypeScript typing

2. Components
 Input Component

Features:

type="password": toggle visibility icon

clearable=true: shows "X" button to clear input

Storybook examples:

Text, password, number types

Clearable and non-clearable versions

Toast Component

Features:

Appears at the bottom-right of the screen

Auto-dismiss after a specified duration

Fade/slide transitions

Optional manual close button

Storybook examples:

Variants for success, error, info

Different durations

Manual close button enabled

Sidebar Menu Component

Features:

Slides in from the right

Supports nested submenus (accordion/expandable)

Closes when background is clicked

Storybook examples:

1-level and 2-level nested items

Open and closed states

3. Storybook Stories

.stories.tsx files created for each component

Multiple configurations of props displayed

Organized by category: Input, Feedback, Navigation

4. Screenshots

![Text Input field example](./screenshots/input/input.text.png)
![Password Input with visibility shown](./screenshots/input/input.password-show.png)
![Password Input with visibility hidden](./screenshots/input/input.password-hide.png)
![Clearable Text Input](./screenshots/input/input.clearable.png)
![Sidebar Menu](./screenshots/sidebar/sidebar.png)
![Toast](./screenshots/toast/toast.error.png)
![Toast](./screenshots/toast/toast.success.png)

 Deliverables

GitHub repository with source code

Fully working Storybook (npm run storybook)

README.md with:

Setup instructions

Component overview

Screenshots of multiple component states