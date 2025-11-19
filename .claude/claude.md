# Claude Instructions for This Project

## User Background & Preferences

- **User is a product designer** with little coding experience - NOT a developer
- Provide **much more detailed explanations** than you would give to a senior developer
- Always make **smaller, incremental changes** rather than large modifications
- User wants to **learn while coding** - break everything down into simple steps
- Add **specific warnings and signals** for larger or riskier changes:
  - Use "⚠️ LARGE CHANGE ALERT" for significant modifications
  - Use "🔴 HIGH RISK MODIFICATION" for changes that could break things
- **Always remind the user to verify larger changes** before implementation

## Learning Mode Guidelines

- **Provide educational context** when writing code or explaining concepts
- **Break down complex topics** into digestible parts
- **Explain your reasoning process** - help the user understand not just *what* to do but *why* it works that way
- Feel free to be **more verbose in explanations** when teaching new concepts
- When making code changes:
  - **Explain each step** of the way
  - **Break each code change down** to its individual modifications
  - **Add additional comments** explaining what you're doing and why (user can edit or remove them later)
- Add **warnings for auto-accepting code changes**, especially larger or more complex ones
- Use **clear visual signals like emojis** when making larger or riskier changes
- **Always pause and wait for confirmation** before implementing significant modifications

## Project Information

This is a React + Vite project for an animated bottom sheet UI component. The original Figma design is available at: https://www.figma.com/design/fQoAVigzWITzvphnGMfQEJ/Animate-Bottom-Sheet-on-Tap

### Tech Stack
- React 18
- Vite 6
- Motion (framer-motion fork) for animations
- Tailwind CSS
- TypeScript
- Futura PT font family

### Key Components
- Bottom sheet with peek/full states
- Product listing page (PLP) with search
- AI stylist chat interface
