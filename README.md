# Angular Project

This repository contains a collection of AngularJS-based web applications demonstrating various employee and product management functionalities. The project showcases different implementations using AngularJS 1.x, along with modern CSS frameworks and animations.

## Project Structure

```
Angular_Project/
├── README.md
├── angular.min.js
├── employee/
│   ├── index.html
│   ├── app.js
│   ├── styles.css
│   └── templates/
│       ├── home.html
│       ├── employee-form.html
│       └── employee-list.html
├── Employee-Manager/
│   ├── index.html
│   ├── app.js
│   ├── styles.css
│   └── templates/
│       ├── home.html
│       ├── employee-form.html
│       └── employee-list.html
└── Product/
    ├── index.html
    ├── home.html
    ├── product.html
    └── style.css
```

## Applications

### 1. Employee-Manager (Bootstrap Version)

A comprehensive employee management system built with AngularJS and Bootstrap 5.

**Features:**

- Add, edit, and delete employees
- Employee listing with search and pagination
- Data persistence using localStorage
- Responsive design with Bootstrap components
- Animations using AngularJS ngAnimate

**Technologies:**

- AngularJS 1.8.2
- Bootstrap 5.3.2
- Font Awesome icons
- Animate.css for animations

### 2. Employee (Tailwind + GSAP Version)

An alternative employee management application with a modern design approach.

**Features:**

- Employee CRUD operations
- Sleek UI with Tailwind CSS
- Smooth animations powered by GSAP
- Mobile-responsive navigation
- Gradient backgrounds and modern styling

**Technologies:**

- AngularJS 1.8.2
- Tailwind CSS (via CDN)
- GSAP 3.12.2 for animations
- Font Awesome icons
- Inter font family

### 3. Product Catalog

A simple product catalog application that fetches data from an external API.

**Features:**

- Display products from Fake Store API
- Product listing with basic information
- AngularJS components for modular UI
- Simple routing between home and products pages

**Technologies:**

- AngularJS 1.8.2
- Fake Store API (https://fakestoreapi.com/)
- Custom CSS styling

## How to Run

Since these are client-side AngularJS applications, no server setup is required. Simply open the respective `index.html` files in a web browser:

### Running Employee-Manager App

- Navigate to the `Employee-Manager/` directory
- Open `index.html` in your web browser

### Running Employee App (Tailwind Version)

- Navigate to the `employee/` directory
- Open `index.html` in your web browser

### Running Product Catalog App

- Navigate to the `Product/` directory
- Open `index.html` in your web browser

Alternatively, from the project root, you can use:

- Windows: `start Employee-Manager\index.html`
- macOS/Linux: `open Employee-Manager/index.html`

## Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (for CDN resources and API calls)

## Key Concepts Demonstrated

- AngularJS routing with ngRoute
- Controllers and services
- Data binding and directives
- Local storage for data persistence
- External API integration
- Responsive web design
- CSS frameworks (Bootstrap, Tailwind)
- JavaScript animations (GSAP, Animate.css)
- Component-based architecture

## Development Notes

- All applications use AngularJS 1.8.2, the final version of AngularJS
- Employee data is stored locally in the browser's localStorage
- The Product app fetches real-time data from a public API
- No build process or package managers are required
- All dependencies are loaded via CDN for simplicity

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Adding to GitHub

To add this project to GitHub, initialize a Git repository with `git init`, add files with `git add .`, commit with `git commit -m "Initial commit"`, create a new repo on GitHub, add the remote origin, and push with `git push -u origin master`.

## Contributing

This project serves as a demonstration of AngularJS capabilities. Feel free to explore, modify, and extend the applications for learning purposes.
