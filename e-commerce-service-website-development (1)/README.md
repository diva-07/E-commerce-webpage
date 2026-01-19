# Dematrix Solutions - Computer Services E-Commerce

A comprehensive e-commerce website for computer support and services built with React.

## Features

- 🛒 Service listing with categories
- 🛍️ Shopping cart functionality
- 👤 User authentication (Admin & User roles)
- ✏️ Admin panel to edit/add/delete services
- 💰 Indian Rupee (₹) currency
- 📱 Fully responsive design
- 💾 Local storage for data persistence
- 🎨 Modern UI with Tailwind CSS

## Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Start the development server:**
```bash
npm start
```

The application will open at [http://localhost:3000](http://localhost:3000)

## Login Credentials

### Admin (Full Access)
- **Email:** admin@dematrix.com
- **Password:** admin123
- **Permissions:** Edit, add, and delete services

### Regular User (View Only)
- **Email:** user@dematrix.com
- **Password:** user123
- **Permissions:** Browse and purchase services

## Project Structure

```
dematrix-solutions/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Hero.js
│   │   ├── Features.js
│   │   ├── Services.js
│   │   ├── Cart.js
│   │   ├── ServiceRequestForm.js
│   │   ├── LoginModal.js
│   │   ├── EditServiceModal.js
│   │   ├── AddServiceModal.js
│   │   ├── About.js
│   │   ├── Contact.js
│   │   ├── Footer.js
│   │   └── Notification.js
│   ├── data/
│   │   └── servicesData.js
│   ├── App.js
│   ├── App.css
│   └── index.js
├── package.json
└── README.md
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App

## Technologies Used

- React 18
- Tailwind CSS
- LocalStorage API
- JavaScript ES6+

## Admin Features

When logged in as admin, you can:
- ✏️ Edit existing services (price, name, description, features)
- ➕ Add new services
- 🗑️ Delete services
- All changes are saved automatically

## Deployment

To build for production:
```bash
npm run build
```

Deploy the `build` folder to any static hosting service like:
- Netlify
- Vercel
- GitHub Pages
- Firebase Hosting

## License

This project is open source and available under the MIT License.

## Contact

For support, email info@dematrix.com
