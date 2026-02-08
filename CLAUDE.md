# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview
This is a static website for Jenny Raphael Therapies, built with vanilla HTML, CSS, and JavaScript. The site showcases various therapeutic services including massage, aromatherapy, reflexology, and Hopi ear candles.

## Architecture

### Frontend Structure
- Static HTML pages with shared components (navigation, footer)
- CSS modules organized by functionality:
  - main.css: Core styles and variables
  - navigation.css: Navigation and menu components
  - service-page.css: Service page templates
  - animations.css: Shared animations and transitions
  - contact.css: Contact form styling

### Key Features
- Mobile-first responsive design
- Hamburger menu navigation for mobile
- Scroll-based animations and transitions
- Image gallery system for treatment rooms
- Contact form with client-side validation

### Image System
The site uses two main image categories:
- Service images: Located in images/services/
- Treatment room images: Located in images/rooms/

## Development

### Local Development
The site is purely static, so you can serve it using any local HTTP server. For example:
```bash
# Using Python's built-in server
python -m http.server

# Using Node's http-server
npx http-server
```

### Building
No build step is required as this is a vanilla HTML/CSS/JS project. Files in the src/ directory can be deployed directly.

### Directory Structure
```
src/
├── css/          # Stylesheet modules
├── js/           # JavaScript modules
├── images/       # Image assets
└── pages/        # Individual service pages
```

## Deployment
The site is designed to be deployed to any static hosting service. All assets are relative-pathed for compatibility.