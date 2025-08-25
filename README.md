# JSON to Bullet Points Converter
## Overview
This is a simple React application built with Vite and Tailwind CSS that converts a JSON string into a hierarchical bullet-point list. The application features a responsive two-column layout with a textarea for JSON input and an output section displaying the JSON as nested `<ul>/<li>` elements. It includes error handling for invalid JSON and a clean, user-friendly interface.

## Features
- **JSON Input:** Enter a JSON string in a textarea.
- **Hierarchical Output:** Converts JSON into nested bullet points, handling both objects and arrays.
- **Responsive Design:** Two-column layout on desktop, stacking vertically on mobile.
- **Error Handling:** Displays error messages for invalid or empty JSON input.
- **Styling:** Uses Tailwind CSS for a modern, clean UI with bordered, rounded cards and a primary blue button.

## Requirements
- Node.js (v16 or higher)
- npm or Yarn
- A modern web browser

## Usage
1. Enter a valid JSON string in the textarea (e.g., `{"name": "John", "address": {"city": "New York"}, "item": ["apple", "banana"]}`).
2. Click the "Generate" button to convert the JSON into a hierarchical bullet-point list.
3. View the output in the right column (or below on mobile).
4. If the JSON is invalid or empty, an error message will appear below the textarea.

