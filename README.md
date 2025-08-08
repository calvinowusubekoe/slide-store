# 🏪 SlideStore - Premium Slides E-commerce Platform

A modern, responsive e-commerce platform built with React and Vite, designed specifically for selling premium slides and footwear. Features a complete admin panel for product management, user-friendly shopping experience, and beautiful UI design.

![SlideStore Preview](https://via.placeholder.com/800x400/3B82F6/FFFFFF?text=SlideStore+Preview)

## ✨ Features

### 🛍️ **Customer Features**
- **Product Catalog**: Browse through a curated collection of premium slides
- **Advanced Filtering**: Filter by category, search by name/description
- **Dual View Modes**: Grid and List view for different browsing preferences
- **Quick View**: Modal popup for quick product preview without leaving the page
- **Product Details**: Comprehensive product pages with images, descriptions, sizes, and colors
- **WhatsApp Integration**: Direct ordering through WhatsApp with pre-filled messages
- **Responsive Design**: Perfect experience on desktop, tablet, and mobile devices

### 🔧 **Admin Features**
- **Secure Authentication**: Password-protected admin login
- **Dashboard Analytics**: Overview of products, stock levels, and categories
- **Product Management**: Full CRUD operations (Create, Read, Update, Delete)
- **Bulk Operations**: Manage multiple products efficiently
- **Search & Filter**: Advanced admin search and filtering capabilities
- **Real-time Updates**: Instant updates to product catalog

### 🎨 **Design Features**
- **Modern UI**: Clean, professional design with gradient accents
- **Smooth Animations**: Hover effects, transitions, and micro-interactions
- **Loading States**: Professional loading indicators throughout the app
- **Error Handling**: Graceful error states and user feedback
- **Accessibility**: Proper ARIA labels and keyboard navigation

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/slides-store.git
   cd slides-store
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 📁 Project Structure

```
slides-store/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation header with admin controls
│   │   ├── Footer.jsx          # Site footer
│   │   ├── ProductCard.jsx     # Product card for grid view
│   │   ├── ProductList.jsx     # Product list component
│   │   ├── QuickViewModal.jsx  # Quick view modal
│   │   └── ProtectedRoute.jsx  # Admin route protection
│   ├── contexts/
│   │   └── AdminContext.jsx    # Admin authentication context
│   ├── data/
│   │   └── slides.js          # Initial product data
│   ├── pages/
│   │   ├── Home.jsx           # Landing page
│   │   ├── Products.jsx       # Product catalog page
│   │   ├── ProductDetails.jsx # Individual product page
│   │   ├── About.jsx          # About page
│   │   ├── Contact.jsx        # Contact page
│   │   ├── AdminLogin.jsx     # Admin login page
│   │   ├── AdminDashboard.jsx # Admin dashboard
│   │   ├── AdminProducts.jsx  # Admin product management
│   │   ├── AdminAddProduct.jsx # Add product form
│   │   └── AdminEditProduct.jsx # Edit product form
│   ├── services/
│   │   └── productService.js  # Product CRUD operations
│   ├── App.jsx               # Main app component with routing
│   ├── main.jsx              # App entry point
│   ├── index.css             # Global styles
│   └── App.css               # App-specific styles
├── package.json
├── vite.config.js
└── README.md
```

## 🔐 Admin Access

### Default Admin Credentials
- **URL**: `/admin/login`
- **Password**: `admin123`

### Admin Features
1. **Dashboard** (`/admin/dashboard`)
   - Product statistics
   - Quick actions
   - Recent products overview

2. **Product Management** (`/admin/products`)
   - View all products
   - Search and filter products
   - Edit and delete products

3. **Add Product** (`/admin/products/add`)
   - Comprehensive product form
   - Image URL, pricing, description
   - Size and color management
   - Category selection

4. **Edit Product** (`/admin/products/edit/:id`)
   - Pre-populated form
   - Update any product field
   - Real-time validation

## 🛠️ Technical Stack

### Frontend
- **React 18**: Modern React with hooks and functional components
- **Vite**: Fast build tool and development server
- **React Router**: Client-side routing
- **Tailwind CSS**: Utility-first CSS framework
- **LocalStorage**: Client-side data persistence

### Key Libraries
- `react-router-dom`: Routing
- `@vitejs/plugin-react`: Vite React plugin
- `tailwindcss`: CSS framework
- `autoprefixer`: CSS vendor prefixing

## 🎯 Core Features Explained

### Product Management System
The app uses a sophisticated product management system with localStorage persistence:

```javascript
// Product structure
{
  id: 1,
  name: "Classic Black Slide",
  price: "GHS 150",
  image: "https://example.com/image.jpg",
  description: "Premium comfort slides...",
  category: "Classic",
  inStock: true,
  rating: 4.8,
  reviews: 124,
  sizes: ["6", "7", "8", "9", "10", "11", "12"],
  colors: ["Black", "Navy", "Gray"],
  availableColors: [
    { name: "Black", hex: "#000000" },
    { name: "Navy", hex: "#1e3a8a" }
  ]
}
```

### Admin Authentication
Secure admin authentication using React Context:

```javascript
// Admin context provides authentication state
const { isAdmin, login, logout } = useAdmin();
```

### Responsive Design
Mobile-first design with Tailwind CSS breakpoints:
- **Mobile**: 1 column grid
- **Tablet**: 2-3 column grid  
- **Desktop**: 4 column grid
- **Large screens**: Optimized spacing and typography

## 🔧 Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Environment Variables
Create a `.env` file in the root directory:

```env
VITE_APP_TITLE=SlideStore
VITE_APP_DESCRIPTION=Premium slides for every style
```

## 🎨 Customization

### Styling
The app uses Tailwind CSS with custom configuration:

```javascript
// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          600: '#2563eb',
          700: '#1d4ed8',
        }
      }
    }
  }
}
```

### Adding New Categories
Update the categories array in admin forms:

```javascript
const categories = ['Classic', 'Comfort', 'Premium', 'Sport', 'Luxury', 'Eco', 'Beach'];
```

### Modifying Product Structure
Update the product service and forms to match your data structure.

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect the Vite configuration
3. Deploy with zero configuration

### Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure build settings if needed

### Other Platforms
The app can be deployed to any static hosting service:
- GitHub Pages
- Firebase Hosting
- AWS S3 + CloudFront
- DigitalOcean App Platform

## 🔒 Security Considerations

### Admin Authentication
- Simple password-based authentication for demo purposes
- In production, implement proper JWT or session-based auth
- Consider adding rate limiting and brute force protection

### Data Persistence
- Currently uses localStorage for demo purposes
- In production, implement a proper backend API
- Consider using a headless CMS like Strapi or Sanity

## 🐛 Troubleshooting

### Common Issues

**Products not loading**
```bash
# Clear localStorage and reset products
1. Open browser developer tools
2. Go to Application > Local Storage
3. Delete the 'products' key
4. Refresh the page
```

**Admin login not working**
```bash
# Reset admin session
1. Open browser developer tools
2. Go to Application > Local Storage
3. Delete the 'adminToken' key
4. Try logging in again with password: admin123
```

**Build errors**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Commit your changes: `git commit -m 'Add feature'`
5. Push to the branch: `git push origin feature-name`
6. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React Team**: For the amazing framework
- **Vite Team**: For the fast build tool
- **Tailwind CSS**: For the utility-first CSS framework
- **Unsplash**: For the beautiful product images

## 📞 Support

For support, email support@slidestore.com or create an issue in this repository.

---

**Built with ❤️ using React, Vite, and Tailwind CSS**
