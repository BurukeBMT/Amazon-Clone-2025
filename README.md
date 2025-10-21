# 🛒 Amazon Clone 2025

A modern, fully functional e-commerce web application built with React, mimicking the Amazon shopping experience. This project includes user authentication, product browsing, shopping cart, payment processing, and order management. 🚀

**Live Demo:** [https://amazon-bmt.netlify.app/](https://amazon-bmt.netlify.app/) 🌐  
**Repository:** [GitHub](https://github.com/BurukeBMT/Amazon-Clone-2025.git) 📂

## 🚀 Features

### ✨ Core Functionality
- **🔐 User Authentication**: Sign up and sign in using Firebase Authentication.
- **🛍️ Product Browsing**: Browse products by categories or search results.
- **🛒 Shopping Cart**: Add, remove, and manage items in the cart.
- **💳 Payment Processing**: Secure payments via Stripe integration.
- **📦 Order History**: View past orders for authenticated users.
- **📱 Responsive Design**: Optimized for desktop and mobile devices.

### 🛠️ Technical Features
- **⚡ Real-time Data**: Firebase Firestore for storing user data and orders.
- **🔗 API Integration**: Axios for fetching product data from Fake Store API.
- **📊 State Management**: React Context API for global state.
- **🧭 Routing**: React Router for navigation.
- **🎨 UI Components**: Material-UI for ratings and other components.
- **🎠 Image Carousel**: React Responsive Carousel for product showcases.
- **⏳ Loading States**: React Spinners for better UX.
- **✅ Form Validation**: PropTypes for component prop validation.

## 🛠️ Tech Stack

### Frontend
- **React 18**: Modern React with hooks and functional components.
- **Vite**: Fast build tool and development server.
- **React Router DOM**: Client-side routing.
- **Firebase**: Authentication and database.
- **Stripe**: Payment processing.
- **Axios**: HTTP client for API calls.
- **Material-UI**: UI components (e.g., Rating).
- **React Icons**: Icon library.
- **React Spinners**: Loading indicators.
- **Numeral**: Number formatting for currency.

### Development Tools
- **ESLint**: Code linting.
- **Vite Plugins**: React plugins for fast refresh.

## 📦 Installation

1. **📥 Clone the repository**:
   ```bash
   git clone <r>
   cd amazon-clone-2025
   ```

2. **📦 Install dependencies**:
   ```bash
   npm install
   ```

3. **🔥 Set up Firebase**:
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/).
   - Enable Authentication and Firestore.
   - Copy your Firebase config and replace in `src/utility/firebase.jsx`.

4. **💳 Set up Stripe**:
   - Get your Stripe publishable key.
   - Replace the key in `src/Router.jsx` (for frontend) and ensure the backend API has the secret key.

5. **▶️ Start the development server**:
   ```bash
   npm run dev
   ```

   The app will run on `http://localhost:5173` (default Vite port). 🌐

## 🏗️ Project Structure

```
src/
├── API/                    # API endpoints and Axios config
├── Components/             # Reusable UI components
│   ├── Carousel/          # Image carousel
│   ├── Category/          # Category browsing
│   ├── DataProvider/      # Global state management
│   ├── Header/            # Navigation header
│   ├── Layout/            # Page layout wrapper
│   ├── Loader/            # Loading spinner
│   ├── Product/           # Product display components
│   └── ProtectRoute/      # Route protection for auth
├── page/                  # Page components
│   ├── Auth/              # Sign in/up page
│   ├── Cart/              # Shopping cart
│   ├── Landing/           # Home page
│   ├── Orders/            # Order history
│   ├── Payment/           # Payment page
│   ├── ProductDetails/    # Product detail view
│   └── Results/           # Search/category results
├── utility/               # Utilities and constants
│   ├── actiontype.jsx     # Action types for reducer
│   ├── firebase.jsx       # Firebase config
│   └── reducer.jsx        # State reducer
├── App.jsx                # Main app component
├── Router.jsx             # Routing configuration
└── main.jsx               # App entry point
```

## 🚀 Usage

### ▶️ Running the App
1. The backend API is deployed at **https://amazon-api-0az0.onrender.com**. 🌐 (No need to run locally unless developing the API).
2. Start the frontend: `npm run dev`. 🚀
3. Open `http://localhost:5173` in your browser. 🌐

### 🎮 Key Interactions
- **🛍️ Browse Products**: Visit the home page to see featured products and categories.
- **🔍 Search**: Use the search bar in the header (currently a placeholder).
- **🛒 Add to Cart**: Click "Add to Cart" on product cards.
- **💳 Checkout**: Go to cart and proceed to payment (requires login). Use test card details below.
- **📦 View Orders**: Access order history from the header (requires login).

## 🔧 Scripts

- `npm run dev`: ▶️ Start development server.
- `npm run build`: 🏗️ Build for production.
- `npm run lint`: 🧹 Run ESLint for code quality.
- `npm run preview`: 👀 Preview production build.

## 🔒 Environment Setup

### 🔥 Firebase Configuration
Update `src/utility/firebase.jsx` with your Firebase config:
```javascript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  // ... other config
};
```

### 💳 Stripe Keys
- Frontend: Update the publishable key in `src/Router.jsx`. 🔑
- Backend: Ensure the Amazon-API project has the secret key in `.env`. 🔒

## 🤝 Contributing

1. 🍴 Fork the repository.
2. 🌿 Create a feature branch: `git checkout -b feature/your-feature`.
3. 🔄 Make changes and test thoroughly.
4. 🧹 Run `npm run lint` to ensure code quality.
5. 💾 Commit changes: `git commit -m 'Add your feature'`.
6. 📤 Push to branch: `git push origin feature/your-feature`.
7. 🔄 Submit a pull request.

## 📝 Notes

- 🎓 This is a demo project using the Fake Store API for product data.
- 💳 Payment processing uses Stripe test mode (via deployed API at https://amazon-api-0az0.onrender.com).
- 🔥 Firebase rules should be configured for test use.
- 🧹 The app includes ESLint rules for code consistency.

## 📄 License

This project is for educational purposes. Feel free to use and modify as needed. 📚

## 🎓 Educational Purpose

This project is created for educational purposes to demonstrate a full-stack e-commerce application. 🛒

### 🧪 Test Payment Details
For testing payments, use the following Stripe test card:
- **Card Number:** 4242 4242 4242 4242 (Visa)
- **CVC:** Any 3 digits
- **Expiration Date:** Any date after today (MM/YY)
- **Postal Code:** Any valid postal code

## 🙋 Support

If you encounter issues or have questions:
1. 🐛 Check the console for errors.
2. 📦 Ensure all dependencies are installed.
3. ✅ Verify Firebase and Stripe configurations.
4. 📧 Open an issue on GitHub for bugs or feature requests.
