# Etch a Sketch

A modern, interactive digital drawing application built with vanilla JavaScript, Tailwind CSS, and Vite. Draw pixel art on a customizable grid with multiple drawing modes and effects.

## Features

- **Drawing Canvas**: Click and drag to draw on a dynamic grid
- **Adjustable Grid Size**: Change grid dimensions from 1x1 to 100x100
- **Grid Lines Toggle**: Show or hide grid lines for cleaner visuals
- **Color Picker**: Select any color to draw with
- **Drawing Modes**:
  - **Standard Drawing**: Draw with your selected color
  - **Eraser**: Clear pixels from the canvas
  - **Rainbow Mode**: Draw with random colors for each pixel
  - **Shade Mode**: Progressive darkening effect with each pass
- **Clear Canvas**: Reset the entire drawing with a confirmation dialog
- **Responsive Design**: Works on different screen sizes

## Tech Stack

- **HTML5**: Semantic markup
- **CSS3 & Tailwind CSS**: Modern styling and utility-first design
- **JavaScript (Vanilla)**: Pure JavaScript for interactivity
- **Vite**: Fast build tool and development server
- **PostCSS**: CSS processing
- **Google Material Symbols**: Icon library

## Installation

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

## Build

Create a production build:

```bash
npm build
```

The optimized files will be in the `dist/` directory.

## How to Use

1. **Start Drawing**: Move your mouse onto the grid and click to draw
2. **Adjust Grid Size**: Use the slider at the bottom to change grid dimensions
3. **Toggle Grid Lines**: Click the "Grid" button to show/hide grid lines
4. **Change Color**: Click the color picker to select your drawing color
5. **Erase**: Click the "Eraser" button to remove pixels
6. **Rainbow Mode**: Click the "Random" button to draw with random colors
7. **Shade Mode**: Click the "Shade" button to gradually darken areas as you draw over them
8. **Clear Canvas**: Click the "Clear" button and confirm to reset the entire drawing

## Project Structure

```
.
├── index.html          # Main HTML file
├── style.css           # Global styles and CSS variables
├── script.js           # Application logic and interactivity
├── package.json        # Dependencies and scripts
├── postcss.config.mjs  # PostCSS configuration
└── README.md          # This file
```

## Browser Support

Works in all modern browsers that support:

- ES6+ JavaScript
- CSS Grid and Flexbox
- CSS Custom Properties

## License

This project is open source and available under the MIT License.

## Author

Created as a fun drawing application project.
