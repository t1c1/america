# react-usa-takeover 🇺🇸

A patriotic full-screen USA takeover animation for React. Click the flag, witness freedom.

![Made in USA](https://img.shields.io/badge/Made%20in-USA-blue?style=flat-square)
![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue?style=flat-square)

## Demo

Click the 🇺🇸 flag to trigger:
- Fireworks launching across the screen
- American flag formation with 50 animated stars
- Eagles soaring with F-16 fighter jets
- Liberty Bell ringing
- Grand finale with 50-eagle squadron, helicopters, and B-2 bomber flyover
- Confetti in red, white, and blue

## Installation

```bash
npm install react-usa-takeover
# or
yarn add react-usa-takeover
# or
pnpm add react-usa-takeover
```

## Usage

```tsx
import { USFlagWithFireworks } from 'react-usa-takeover';
import 'react-usa-takeover/dist/styles.css';

function Footer() {
  return (
    <footer>
      <span>Made in America</span>
      <USFlagWithFireworks />
    </footer>
  );
}
```

## Features

- **6-Stage Animation Sequence**: 13-second choreographed patriotic experience
- **Responsive**: Works on mobile and desktop
- **Accessible**: Includes ARIA labels and keyboard support
- **TypeScript**: Full type definitions included
- **Lightweight**: No external dependencies beyond React
- **Customizable**: CSS variables for theming

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string` | `''` | Additional CSS classes for the flag trigger |
| `duration` | `number` | `13000` | Total animation duration in ms |
| `onOpen` | `() => void` | - | Callback when takeover opens |
| `onClose` | `() => void` | - | Callback when takeover closes |

## CSS Customization

Override these CSS variables to customize colors:

```css
:root {
  --usa-red: #B22234;
  --usa-white: #FFFFFF;
  --usa-blue: #3C3B6E;
}
```

## Animation Stages

1. **Initial Burst** (0-0.5s): Shockwave effect
2. **Fireworks** (0.5-2s): 12 firework launchers
3. **Flag Formation** (2-4s): 13 stripes + 50 stars animate in
4. **Wave Effect** (4-6s): Patriotic shimmer across screen
5. **Eagle Flyover** (6-8s): Eagle with F-16 escort
6. **Liberty Bell** (8-10s): Bell rings with sound waves
7. **Grand Finale** (10-13s): 50-eagle squadron, helicopters, B-2 bomber, confetti

## Why?

Because sometimes your users need a reminder of what makes this country great. Built for [BOMForge](https://bomforge.com) - helping rebuild American manufacturing, one part at a time.

## License

MIT - Go forth and spread freedom.

---

*"The Arsenal of Democracy never closed. It just went digital."*
