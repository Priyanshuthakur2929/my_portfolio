# Priyanshu Raj Portfolio

A modern, responsive personal portfolio website showcasing frontend development skills, projects, and experience.

## Features

✨ **Interactive Design**
- Dark/Light mode toggle with localStorage persistence
- Smooth scroll animations and reveal effects
- Typing animation for dynamic hero text
- Responsive hamburger menu for mobile

🎨 **Modern UI/UX**
- Clean, minimalist design with electric teal/indigo accent colors
- Mobile-first responsive layout
- Smooth transitions and hover effects
- Professional typography (Syne, DM Sans, Fira Code)

🚀 **Tech Stack**
- HTML5 & CSS3
- Vanilla JavaScript (ES6+)
- React.jsx (optional - can be used as a React component)
- Fully responsive design

## File Structure

```
my_portfolio/
├── index.html        # Main HTML structure
├── style.css         # All styling (dark/light themes)
├── script.js         # Interactive features
├── portfolio.jsx     # React component version
└── README.md         # This file
```

## Features Breakdown

### 1. Theme Toggle
- Dark/Light mode with localStorage persistence
- Smooth color transitions

### 2. Typing Animation
- Cycling through multiple job titles
- Smooth typing and deletion effects

### 3. Sticky Navigation
- Active link tracking using IntersectionObserver
- Smooth navigation between sections

### 4. Animations
- Scroll-reveal effects
- Animated progress bars
- Smooth anchor link scrolling

### 5. Contact Form
- Form submission handling
- Reset functionality

## Usage

### Standalone (Plain HTML/CSS/JS)
Simply open `index.html` in a web browser.

### React Integration
```bash
# Copy into your React project
cp portfolio.jsx src/
cp style.css src/
cp script.js src/

# Update your App.js
import Portfolio from './Portfolio';
export default function App() { return <Portfolio />; }

npm start
```

## Customization

Edit the following in `script.js` and `portfolio.jsx`:

- **Job Titles**: Update the `TITLES` array
- **Skills**: Modify the `SKILLS` object
- **Projects**: Update the `PROJECTS` array
- **Colors**: Edit CSS variables in `:root`

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## License

Personal portfolio © 2026 Priyanshu Raj

## Contact

[Add your contact information here]
