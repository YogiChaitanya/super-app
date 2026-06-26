# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.



--------------------------------

# Frontend Challenge: The super App 
# 1.Objective 

## Project Goal 

Build a multi-feature React application called "The Super App" that combines user registration, category selection, weather updates, news, notes, timers, and entertaiment recommendations into a single cohesive dashboard.

## Problem Statement 

Users typically use multiple applications for different purposes such as checking weather, reading news, taking notes, setting timers, and discovering entertainment content. This project aims to consolidate these utilities into a single, personalized, and visually verified web dashboard.

## Expected Outcome 

By end of this project, users must be able to:
- register using a validated multi-field form.
- select their favorite entertainment categories(with a minimum selection threshold.)
- view a personalized dashboard populated with modular widgets.
- check live weather updates based on real-time location or default cities.
- Read self-rotating layout of real-time news headlines.
- use a functional countdown timer widget(start, pause, reset, custom limits).
- save, edit and delete notes that persist across page reloads.
- discover movies matching selected categories dynamically.
- open high-fidelity modal popups to view individual movie details.

# 2.Design Reference 
## Figma Design URL 

https://www.figma.com/design/8meikbND92bsdBPJQlE1XS/Super-App?node-id=0-1&t=bzsV1KGW4oet62uF-1


## Purpose of the design 
The figma template dicates the layout, strucutral hierarchy, grid parameters, typography system, and interface guidelines across four core views:

1. Registration screen: split-pane layout or centered from container with error with diagnostics and side-art panel.
2. Category selection screen: interactive card grid displaying a selection indicator, custom background styles, and standard category tags.
3. Dashboard page: Modular dashboard grid consisting user profile, weather, news(scrollable or layout-locked), timer(circular or horizontal), and notes widget.
4. Entertainment/ Movie screen: Horizontal-scroll categories or neat grids hosting curated media elements and detailed overlays.

# 3.Technical Requirements 
### Frontend stack 

- core library: React.js
- Language Standard: JavaScript(ES6+)
- Routing Module: React Router DOM
- State Management: Zustand(Recommended for lightweight, performant store subscriptions) or Redux Toolkit.

# CSS & Styling Paradigms 
- Standard CSS or CSS Modules for component scoping.
- Do not use any pre-built UI/component liberaries(e.g., Material UI, Ant Design, etc.,).
- Focus on building reusable components from scratch.
- Follow the provided Figma design as closely as possible.


# API integration specifications

--------------------------------------------------------------------------------------
| API Name   | Provider            | Integration Purpose                             |
| ---------- | --------------------| ----------------------------------------------- |
| Weather API| OpenWeatherMap API  | Fetch current temperature, wind speed, pressure,|
|            |                     | relative humidity, and strutural conditions.    |
| News API   | News API            | Fetch latest headlines, images, descriptions,   |
|            | or wrold news API   | and publisher credentials.                      |
| Movies API | OMDB API/ TMDB API  | Search and display high-resolution movie list   |
|            |                     | arrays mapped to chosen genres.                 |
--------------------------------------------------------------------------------------


# Development Tools 
- Node.js v18.0.0 or higher 
- npm or yarn package mangers 
- VS Code IDE 
- Git version control and GitHub repositories

# 4.Project Features 
## Feature 1: Authentication & Registration 

implement a multi-field form storing local state until validation conditions are satisfied.

* Fields & validation schema:
    - Name: required field, alphanumeric format, no whitespace characters.
    - Username: required field, alphanumeric format, no whitespace characters.
    - Email: required field, validated against typical RFC regex fromats: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.
    - Mobiel Number: Required Field, strictly 10 numeric digits.
* Operational Flow:
    - Error messages must appear inline below any invalid field.
    - Submission block: The navigation to the selection phase must remain restricted until the regestration transaction validates successfully.

## Feature 2: Category selection screen 
presents grid of custom-styled intreset categories to tail-craft the dashboard recommendation database.

* Available Genres:
    - Action
    - Comedy 
    - Drama
    - Music 
    - Sports 
    - Thriller 
    - Fantasy
    - Romance 
* Validation Mechanism:
    - The user must select at least 3 categories to qualify.
    - The selection status of card must toggle interactively upon clik.
    - The "Continue" button remains locked or conditionally disabled if the array length of selected categories is less than 3.

# Feature 3: Super Dashboard 

A grid-based view providing real-time data blocks and productivity panels.

# User Profile Widget 
- renders the basic registrant profile collected from the initial step(Name, username, email, and mobile)
- display a visual breakdown of the user's selected category chips.

# Weather widget 
- quaries openWeatherMap using native coordinates or designated fallbacks.
- renders temperature metrics, atmospheric pressure, relative humidity, wind speed indices, and corresponding condition icons.

# News widget 
- Fetches top-tier articles from the designated news endpoint.
- Auto Rotation Loop: uses an active timer event(setInterval) to advance the highlighted article index every 2 seconds.
- Handles layout clipping elegantly using standard ellipsis truncation.

# Timer widget 
- offers custom duration controls representing hours, minutes, and seconds.
- implements precise pause, play, restart, and state-change routines.
- include countdown triggers to alert the DOM when time expires.

# Notes widget 
- includes a self-contained input field or content-editable area for quick memos.
- updates state on change and persists entries immediately using "localStorage".
- implements clear and update events for real-time document saving.

# Feature 4: entertaiment discovery 
- Calls the OMDB API using qurey strings generated from the user's selected category preferences. 
- Dynamically compiles the horizontal layout or grid cards for each matching category.
- interactive layer: Transitions include scaling ($1.05/times$), ambient drop-shadow enhancement, and smooth hardware-accelerated transitions.
- Detail Modal overlay: clicking movie card loads and API details panel mapping properties like rating, run duration, genre strings, plot elements, and cast members into an overlay container.

# 5. Step-by-step implementation guide

## step1: initialize project 

utilize vite to construct a fast, configured react scaffolding.

npm create vite@latest super-app -- --template react 
cd super-app
npm install 
npm run dev

## step2: install base infrastrucutre 

npm install react-router-dom zustand axios 

## step3: Project Structure Matrix 

verify directory layouts match the modular workspace plan:

super-app/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── RegistrationForm.jsx
│   │   ├── CategoryCard.jsx
│   │   ├── WeatherWidget.jsx
│   │   ├── NewsWidget.jsx
│   │   ├── TimerWidget.jsx
│   │   ├── NotesWidget.jsx
│   │   ├── MovieCard.jsx
│   │   └── MovieModal.jsx
│   ├── pages/
│   │   ├── Register.jsx
│   │   ├── Categories.jsx
│   │   ├── Dashboard.jsx
│   │   └── Movies.jsx
│   ├── services/
│   │   ├── weatherApi.js
│   │   ├── newsApi.js
│   │   └── movieApi.js
│   ├── store/
│   │   └── useStore.js
│   ├── routes/
│   │   └── AppRoutes.jsx
│   ├── App.jsx
│   └── main.jsx
└── package.json


## step4: Routing setup 
* configuration routing for:
    - Registration(/)
    - Categories(/categories)
    - Dashboard(/dashboard)
    - Movies(/movies)
* Enable navigation without page refresh.
* Protect routes so users cannot access dashboard or movies without completing previous steps.

## step5: Registration form 
* create a form link: 
    - Name
    - Username
    - Email
    - Mobile Number 
* validate all fields.
* show inline error messages.
* save valid user data in the global store.
* navigate to categories page after successful submission.

## step6: Zustand Global store
* create a centralized state management store.
* store:
    - user details
    - selected categories
    - notes data
* allow all pages to access shared data without prop drilling.

## step7: Category selection 
- display 8 entertainment categories as cards.
- allow users to select/ deselect categories.
- require a minimum of 3 selections.
- enable continue button only when validation passes.
- save selected categories in the store.

## step8: Dashboard layout 
* build the main dashboard screen.
* Add widgets:
    - User Profile
    - Weather
    - News 
    - Timer 
    - Notes 
* Follow the Figma grid layout and spacing.

## step9: Weather integration
* connect to OpenWeatherMap API.
* Fetch:
    - Temperature 
    - Humidity
    - Pressure 
    - Wind Speed 
    - Weather Condition 
* Display data in the weather widget.
* Handle API failures gracefully.

## step10: News widget
- fetch latest news articles using news API.
- display headline, image, and description.
- automatically switch news every 2 seconds. 
- clean up intervals to avoid memory leaks.

## step11: countdown timer
* allow users set hours, minutes and seconds.
* implement: 
    - start
    - pause
    - resume 
    - reset 
* notify the user when the timer reaches zero.

## step12: Notes widget
- create a notes section for quick memos.
- save notes to local storage.
- load saved notes on page refresh.
- allow editing and clearing notes.

## step13: Movie recommendations
* use OMDB/TMDB API.
* fetch movies based on selected categories.
* display movies cards:
    - poster
    - title 
    - year 
* organize movies category-wise.

## step14: Animations & interactions 
* add hover affects to:
    - category cards 
    - movie cards 
    - buttons
* add smooth transitions and scaling effects.
* improve overall UI experience.

## step15: Movie details modal
* open a modal when a movie card is clicked.
* show:
    - poster 
    - title 
    - genre
    - rating
    - runtime 
    - plot
    - cast 
* allow closing via button or backdrop click.

## step16: Error handling 
* handle: 
    - invalid form inputs 
    - API failures 
    - empty responses 
    - network issues 
* display user-friendly error messages insted of technical errors.

## step17: Responsive Design
* make the application work on:
    - mobile 
    - tablet 
    - desktop 
* use responsive grids and breakpoints.
* ensure all widgets and pages adapt properly to different screen sizes.

# 6. Recommended Project strucutre directory map 

maintain clean modular layouts across files:
- /components/ holds automic blocks(e.g., specific cards or dashboard panels).
- /pages/ acts as view coordinates(handeling high-level strucutres).
- /services/ hold external query configuarations, abstracting API endpoints from UI files.
- /store/ maintains global store definations.

# 7. Submission Requirements 
You must submit all three of the following:

1. GitHub Repository Link - a public repo containing the complete project source code and the analysis document in the README.md
2. Published/Deployed Project Link - a live, working URL
3. screen recording link - a short video(3-5 minutes) explaining your project, its features, and brief walkthrough of the code. upload to google drive, loom, YouTube(unlisted is fine).