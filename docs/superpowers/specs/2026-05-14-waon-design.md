# Waon Design Spec

Date: 2026-05-14
Project: Waon (和音)

## Overview

Waon is a one-page Japanese lofi music web app built with React, Vite, Tailwind CSS, the YouTube IFrame API, Howler.js, and small React Bits accents. The product goal is immediate calm: open the page, click once anywhere, and music begins without setup, navigation, or explanation.

The visual direction is quiet, dark, and spacious. The interface should avoid feature descriptions, onboarding text, promotional copy, and anything that competes with the atmosphere. Only functional UI remains.

## Product Principles

- One page only
- No navigation
- No explanatory feature copy
- Strong whitespace and restrained motion
- Music-first interaction with a single click-anywhere start
- Ambient tools remain secondary to the music player

## Core Experience

When the page loads, the user sees an abstract rainy night scene framed like a modernized Japanese window. The logo sits above a centered player. The rest of the interface stays understated and still.

The first click anywhere on the page activates the session, loads the hidden YouTube player, and starts the first track in the hardcoded queue. From there, the user can manage playback, blend optional ambient sounds, and run a simple focus timer without leaving the page or reading instructions.

## Visual System

### Mood

Dark night, warm, muted, and uncluttered.

### Palette

- Cedar Brown: `#8B4F2F`
- Soft Clay: `#BC9982`
- Misted Sage: `#98A7A6`
- Stone Taupe: `#5D584E`
- Ink Night: `#262723`

### Typography

- `Noto Serif JP` for the logo only
- System sans for metadata, controls, and utility UI

### Background

- CSS-only abstract rainy night scene
- Shoji-inspired window framing, interpreted in a darker modern style
- Continuous rain animation outside the window
- No illustrated room, furniture, or scenic storytelling details

### Motion

- Soft logo fade on initial load
- Blur-fade animation for track title changes
- Extremely sparse sakura particles using React Bits Sparkles
- Low opacity, slow drift, minimal count
- Motion should feel atmospheric rather than decorative

## Layout

### Page Structure

The page is a single full-screen composition with four layers:

1. Background rain scene
2. Sakura sparkle accent layer
3. Center content shell
4. Subtle lower utility section

### Placement

- The logo appears near the upper-middle area
- The player is the central focal point
- Ambient controls and focus timer sit below with much lower visual weight
- Large whitespace surrounds each area

## UI Content Rules

Waon must not include:

- feature descriptions
- onboarding instructions
- marketing subtitles
- helper text like “click anywhere to start”
- clutter panels or nonessential labels

Waon should include only:

- logo
- track title
- artist name
- progress bar
- playback controls
- ambient sound controls
- focus timer controls

## Technical Architecture

The implementation should remain simple and componentized without introducing unnecessary global infrastructure.

### Recommended Structure

- `src/App.jsx`
- `src/main.jsx`
- `src/index.css`
- `src/components/YouTubePlayer.jsx`
- `src/components/AmbientMixer.jsx`
- `src/components/FocusTimer.jsx`
- `src/components/RainScene.jsx`
- `src/components/WaonLogo.jsx`
- `src/lib/youtube.js`
- `src/lib/tracks.js`
- `src/lib/ambient.js`

### State Ownership

`App.jsx` should own the top-level session state:

- whether the app has started
- current track index
- whether the timer is currently in focus or break mode

`YouTubePlayer.jsx` should be the music source of truth and accept commands from the timer for pause and resume behavior.

## Music System

### Source

- Hidden YouTube iframe using the IFrame API
- Custom minimal controls
- One hardcoded queue using specific YouTube video IDs
- No playlist switching

### Metadata

Track UI metadata should come from local app data, not from live YouTube responses. This keeps the interface stable and lets the product show curated titles and artist names consistently.

`src/lib/tracks.js` should hold:

- ordered list of video IDs
- display title
- display artist

### Player UI

The player shows:

- track title
- artist name
- progress bar
- play or pause
- previous
- next
- volume slider

The progress bar must be interactive so the user can scrub within the current track.

## Ambient Sound System

### Sounds

- Rain
- Cafe
- Forest

### Behavior

- All ambient layers are off by default
- Each layer can be toggled independently
- Each layer has its own volume control
- Sounds stream from remote URLs
- Each sound should be loaded lazily on first use to reduce unnecessary network requests
- Howler.js manages looping and volume state

## Focus Timer

### Behavior

- Minimal Pomodoro timer
- Focus session: 25 minutes
- Break session: 5 minutes
- Display remains visually simple and secondary

### Playback Coordination

- When a focus session ends, music pauses automatically
- The app enters break mode automatically
- When the break ends, the next focus session begins automatically
- Music resumes automatically at the beginning of the next focus session

## Interaction Flow

### Initial Load

- Background scene is visible immediately
- Logo is visible with a soft fade
- Player appears calm and ready without instructions

### First Interaction

The first click anywhere on the page should:

- activate the app session
- initialize the YouTube player
- begin playback of the first hardcoded track
- fade in the relevant active-state UI subtly

### Track Changes

- The track title updates with Blur Text animation
- The artist name updates with a simple static transition
- Progress stays synchronized with the current track

## Styling Boundaries

Tailwind CSS should handle:

- spacing
- layout
- typography
- palette application
- general component styling

Custom CSS in `src/index.css` should handle:

- rain animation
- shoji-inspired framing
- slider refinements
- any bespoke atmospheric effects not suited to utility classes alone

## Verification Criteria

The first implementation pass is complete when:

- the page loads as a calm one-page experience with no explanatory clutter
- first click anywhere starts the music
- play or pause, previous, next, volume, and scrubbing work
- title and artist update correctly on track changes
- ambient sounds can be toggled and mixed independently
- timer pauses music during breaks and resumes it for the next focus session
- the layout remains balanced on desktop and mobile

## Out of Scope

The first version does not include:

- navigation
- multiple pages
- playlist switching
- account features
- track search
- theme switching
- explanatory copy or onboarding
- decorative sections unrelated to playback and focus
