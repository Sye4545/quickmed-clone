// import React, { useState, useEffect } from 'react';
// import HomePage from './components/Homepage/HomePage';
// import Login from './components/Login';
// import Signup from './components/Signup';
// import UserDashboard from './components/user/UserDashboard';
// import VendorDashboard from './components/vendor/VendorDashboard';
// import DoctorDashboard from './components/doctor/DoctorDashboard';
// import DeliveryDashboard from './components/delivery/DeliveryDashboard';
// import AdminLogin from './components/admin/AdminLogin';
// import AdminDashboard from './components/admin/AdminDashboard';
// import ReviewModal from './components/Homepage/ReviewModal';

// import { ProfileProvider } from './components/user/ProfileContext';
// import './App.css';

// function App() {
//   const [currentPage, setCurrentPage] = useState('home');
//   const [authMode, setAuthMode] = useState('login');
//   const [currentUser, setCurrentUser] = useState(null);
//   const [showReviewModal, setShowReviewModal] = useState(false);
//   const [reviews, setReviews] = useState([]);

//   const userTypeToPageMap = {
//     vendor: 'vendorDashboard',
//     doctor: 'doctorDashboard',
//     delivery: 'deliveryDashboard',
//     admin: 'adminDashboard',
//   };

//   // Load reviews from localStorage on component mount
//   useEffect(() => {
//     const savedReviews = localStorage.getItem('quickmed-reviews');
//     if (savedReviews) {
//       setReviews(JSON.parse(savedReviews));
//     }
//   }, []);

//   useEffect(() => {
//     const user = localStorage.getItem('currentUser');
//     if (user) {
//       try {
//         const userData = JSON.parse(user);
//         setCurrentUser(userData);
//         setCurrentPage(userTypeToPageMap[userData.userType] || 'dashboard');
//       } catch (error) {
//         console.error('Error parsing user data:', error);
//         localStorage.removeItem('currentUser');
//       }
//     }
//   }, []);

//   const handleLoginSuccess = (user) => {
//     setCurrentUser(user);
//     localStorage.setItem('currentUser', JSON.stringify(user));
//     setCurrentPage(userTypeToPageMap[user.userType] || 'dashboard');
//   };

//   const handleLogout = () => {
//     localStorage.removeItem('currentUser');
//     setCurrentUser(null);
//     setCurrentPage('home');
//   };

//   const navigateToAuth = () => {
//     setCurrentPage('auth');
//     setAuthMode('login');
//   };

//   const navigateToAdmin = () => {
//     setCurrentPage('adminAuth');
//     setAuthMode('login');
//   };

//   const switchToSignup = () => setAuthMode('signup');
//   const switchToLogin = () => setAuthMode('login');
  
//   const handleSignupSuccess = () => {
//     setAuthMode('login');
//     setCurrentPage('auth');
//   };

//   const handleBackToHome = () => setCurrentPage('home');

//   // NEW FUNCTION: Handle navigation to login from services
//   const handleNavigateToLogin = () => {
//     setCurrentPage('auth');
//     setAuthMode('login');
//   };

//   // Review Modal Functions
//   const handleWriteReview = () => {
//     setShowReviewModal(true);
//   };

//   const handleReviewSubmit = (newReview) => {
//     const reviewToAdd = {
//       ...newReview,
//       avatar: newReview.name.split(' ').map(n => n[0]).join('').toUpperCase(),
//       id: Date.now()
//     };
    
//     const updatedReviews = [reviewToAdd, ...reviews];
//     setReviews(updatedReviews);
//     localStorage.setItem('quickmed-reviews', JSON.stringify(updatedReviews));
//     setShowReviewModal(false);
//   };

//   const handleCloseReviewModal = () => {
//     setShowReviewModal(false);
//   };

//   const renderAuthPage = () => (
//     authMode === 'login' ? (
//       <Login 
//         onSwitchToSignup={switchToSignup}
//         onLoginSuccess={handleLoginSuccess}
//         onBackToHome={handleBackToHome}
//       />
//     ) : (
//       <Signup 
//         onSwitchToLogin={switchToLogin}
//         onSignupSuccess={handleSignupSuccess}
//         onBackToHome={handleBackToHome}
//       />
//     )
//   );

//   const renderPage = () => {
//     switch (currentPage) {
//       case 'home':
//         return (
//           <HomePage
//             onNavigateToAuth={navigateToAuth}
//             onNavigateToAdmin={navigateToAdmin}
//             onNavigateToLogin={handleNavigateToLogin} // ADD THIS PROP
//             onWriteReview={handleWriteReview}
//             reviews={reviews}
//           />
//         );

//       case 'auth':
//         return renderAuthPage();

//       case 'adminAuth':
//         return (
//           <AdminLogin
//             onLoginSuccess={handleLoginSuccess}
//             onBackToHome={handleBackToHome}
//           />
//         );

//       case 'dashboard':
//         return (
//           <UserDashboard
//             user={currentUser}
//             onLogout={handleLogout}
//             onWriteReview={handleWriteReview}
//           />
//         );

//       case 'vendorDashboard':
//         return (
//           <VendorDashboard
//             user={currentUser}
//             onLogout={handleLogout}
//           />
//         );

//       case 'doctorDashboard':
//         return (
//           <DoctorDashboard
//             user={currentUser}
//             onLogout={handleLogout}
//           />
//         );

//       case 'deliveryDashboard':
//         return (
//           <DeliveryDashboard
//             user={currentUser}
//             onLogout={handleLogout}
//           />
//         );

//       case 'adminDashboard':
//         return (
//           <AdminDashboard
//             user={currentUser}
//             onLogout={handleLogout}
//           />
//         );

//       default:
//         return (
//           <HomePage
//             onNavigateToAuth={navigateToAuth}
//             onNavigateToAdmin={navigateToAdmin}
//             onNavigateToLogin={handleNavigateToLogin} // ADD THIS PROP
//             onWriteReview={handleWriteReview}
//             reviews={reviews}
//           />
//         );
//     }
//   };

//   return (
//     <ProfileProvider>
//       <div className="App">
//         {renderPage()}
        
//         {/* Review Modal */}
//         {showReviewModal && (
//           <ReviewModal
//             onClose={handleCloseReviewModal}
//             onReviewSubmit={handleReviewSubmit}
//           />
//         )}
//       </div>
//     </ProfileProvider>
//   );
// }

// export default App;

import React, { useState, useEffect } from 'react';
import HomePage from './components/Homepage/HomePage';
import Login from './components/Login';
import Signup from './components/Signup';
import UserDashboard from './components/user/UserDashboard';
import VendorDashboard from './components/vendor/VendorDashboard';
import DoctorDashboard from './components/doctor/DoctorDashboard';
import DeliveryDashboard from './components/delivery/DeliveryDashboard';
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';
import ReviewModal from './components/Homepage/ReviewModal';

import { ProfileProvider } from './components/user/ProfileContext';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [authMode, setAuthMode] = useState('login');
  const [currentUser, setCurrentUser] = useState(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [cart, setCart] = useState([]);

  const userTypeToPageMap = {
    vendor: 'vendorDashboard',
    doctor: 'doctorDashboard',
    delivery: 'deliveryDashboard',
    admin: 'adminDashboard',
  };

  // ✅ UPDATED: loadCartFromBackend with proper formatting
  const loadCartFromBackend = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const res = await fetch("http://127.0.0.1:8000/cart/list/", {
        headers: { Authorization: "Bearer " + token }
      });

      const data = await res.json();

      // Convert backend cart → frontend cart
      const formatted = data.map(item => ({
        cartItemId: item.id,  // cart item ID from backend
        medicineId: item.medicine_id, // Keep medicineId for Products.js
        name: item.medicine_name,
        vendor: item.medicine_brand,
        price: Number(item.medicine_price),
        quantity: item.quantity
      }));

      console.log("🔥 FORMATTED CART:", formatted);

      setCart(formatted);
      localStorage.setItem("quickmed-cart", JSON.stringify(formatted));

    } catch (err) {
      console.error("Error loading cart:", err);
    }
  };

  // ✅ 1. Load cart from localStorage on refresh
  useEffect(() => {
    const savedReviews = localStorage.getItem('quickmed-reviews');
    if (savedReviews) {
      setReviews(JSON.parse(savedReviews));
    }

    // Load cart from localStorage
    const savedCart = localStorage.getItem("quickmed-cart");
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // ✅ Save cart to localStorage anytime cart changes
  useEffect(() => {
    localStorage.setItem("quickmed-cart", JSON.stringify(cart));
  }, [cart]);

  // ✅ UPDATED: addToCart function - Simplified and focused on backend
  const addToCart = async (product) => {
    console.log("🔥 ADDING PRODUCT:", product);

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login to save your cart permanently");
      return;
    }

    console.log("👉 FINAL MEDICINE ID:", product.id);

    try {
      console.log("👉 Sending medicine_id to backend:", product.id); // Debug log

      await fetch("http://127.0.0.1:8000/cart/add/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({
          medicine_id: product.id,
          quantity: 1,
        }),
      });

      await loadCartFromBackend();

    } catch (error) {
      console.error("Error adding to cart:", error);
      alert("Failed to add item to cart. Please try again.");
    }
  };

  // ✅ UPDATED: updateQuantity function with proper backend format
  const updateQuantity = async (cartItemId, qty) => {
    const token = localStorage.getItem("token");

    // If user is not logged in, update local cart only
    if (!token) {
      setCart(prev => {
        if (qty <= 0) {
          // Remove item if quantity is 0 or less
          return prev.filter(i => 
            !(i.cartItemId === cartItemId || i.medicineId === cartItemId)
          );
        }
        
        return prev.map(i => {
          if (i.cartItemId === cartItemId || i.medicineId === cartItemId) {
            return { ...i, quantity: qty };
          }
          return i;
        });
      });
      return;
    }

    // If logged in, update backend
    try {
      console.log("👉 Updating cart item:", cartItemId, "to quantity:", qty);
      
      await fetch("http://127.0.0.1:8000/cart/update/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({ 
          item_id: cartItemId,  // This should be cartItemId (backend cart item ID)
          quantity: qty 
        }),
      });

      await loadCartFromBackend();
    } catch (error) {
      console.error("Error updating quantity:", error);
    }
  };

  // ✅ PATCH 1 — Fixed useEffect with token handling
  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser");
    const savedToken = localStorage.getItem("token");

    if (!savedUser || !savedToken || savedToken === "undefined") {
      return;
    }

    try {
      const userData = JSON.parse(savedUser);
      setCurrentUser(userData);
      setCurrentPage(userTypeToPageMap[userData.userType] || "dashboard");
      loadCartFromBackend();
    } catch (err) {
      console.error("Error parsing saved user:", err);
      localStorage.removeItem("currentUser");
      localStorage.removeItem("token");
    }
  }, []);

  // ✅ UPDATED: handleLoginSuccess with proper cart merging
  const handleLoginSuccess = async (user) => {
    const token = user.token;
    localStorage.setItem("token", token);
    localStorage.setItem("currentUser", JSON.stringify(user));
    setCurrentUser(user);

    // Get local cart from localStorage
    const localCart = JSON.parse(localStorage.getItem("quickmed-cart")) || [];
    console.log("🔄 Local cart before merge:", localCart);

    // If there are items in local cart, merge them to backend
    if (localCart.length > 0) {
      try {
        const mergeResponse = await fetch("http://127.0.0.1:8000/cart/merge/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + token,
          },
          body: JSON.stringify({
            items: localCart.map(item => ({
              medicine_id: item.medicineId || item.id,
              quantity: item.quantity
            })),
          }),
        });
        
        const mergeData = await mergeResponse.json();
        console.log("✅ Guest cart merged successfully:", mergeData);
      } catch (error) {
        console.error("Error merging cart:", error);
      }
    }

    // Load merged backend cart
    await loadCartFromBackend();

    // Redirect to correct page
    setCurrentPage(userTypeToPageMap[user.userType] || "dashboard");
  };

  // ✅ PATCH 4 — Fixed handleLogout
  const handleLogout = async () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("token");

    setCurrentUser(null);
    setCart([]);
    setCurrentPage("home");
  };

  const navigateToAuth = () => {
    setCurrentPage('auth');
    setAuthMode('login');
  };

  const navigateToAdmin = () => {
    setCurrentPage('adminAuth');
    setAuthMode('login');
  };

  const switchToSignup = () => setAuthMode('signup');
  const switchToLogin = () => setAuthMode('login');
  
  const handleSignupSuccess = () => {
    setAuthMode('login');
    setCurrentPage('auth');
  };

  const handleBackToHome = () => setCurrentPage('home');

  const handleNavigateToLogin = () => {
    setCurrentPage('auth');
    setAuthMode('login');
  };

  // Review Modal Functions
  const handleWriteReview = () => {
    setShowReviewModal(true);
  };

  const handleReviewSubmit = (newReview) => {
    const reviewToAdd = {
      ...newReview,
      avatar: newReview.name.split(' ').map(n => n[0]).join('').toUpperCase(),
      id: Date.now()
    };
    
    const updatedReviews = [reviewToAdd, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem('quickmed-reviews', JSON.stringify(updatedReviews));
    setShowReviewModal(false);
  };

  const handleCloseReviewModal = () => {
    setShowReviewModal(false);
  };

  const renderAuthPage = () => (
    authMode === 'login' ? (
      <Login 
        onSwitchToSignup={switchToSignup}
        onLoginSuccess={handleLoginSuccess}
        onBackToHome={handleBackToHome}
      />
    ) : (
      <Signup 
        onSwitchToLogin={switchToLogin}
        onSignupSuccess={handleSignupSuccess}
        onBackToHome={handleBackToHome}
      />
    )
  );

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            onNavigateToAuth={navigateToAuth}
            onNavigateToAdmin={navigateToAdmin}
            onNavigateToLogin={handleNavigateToLogin}
            onWriteReview={handleWriteReview}
            reviews={reviews}
            cart={cart}
            addToCart={addToCart}
            updateQuantity={updateQuantity}
            reloadCart={loadCartFromBackend}
          />
        );

      case 'auth':
        return renderAuthPage();

      case 'adminAuth':
        return (
          <AdminLogin
            onLoginSuccess={handleLoginSuccess}
            onBackToHome={handleBackToHome}
          />
        );

      case 'dashboard':
        return (
          <UserDashboard
            user={currentUser}
            onLogout={handleLogout}
            onWriteReview={handleWriteReview}
            cart={cart}
            addToCart={addToCart}
            updateQuantity={updateQuantity}
            reloadCart={loadCartFromBackend}
          />
        );

      case 'vendorDashboard':
        return (
          <VendorDashboard
            user={currentUser}
            onLogout={handleLogout}
          />
        );

      case 'doctorDashboard':
        return (
          <DoctorDashboard
            user={currentUser}
            onLogout={handleLogout}
          />
        );

      case 'deliveryDashboard':
        return (
          <DeliveryDashboard
            user={currentUser}
            onLogout={handleLogout}
          />
        );

      case 'adminDashboard':
        return (
          <AdminDashboard
            user={currentUser}
            onLogout={handleLogout}
          />
        );

      default:
        return (
          <HomePage
            onNavigateToAuth={navigateToAuth}
            onNavigateToAdmin={navigateToAdmin}
            onNavigateToLogin={handleNavigateToLogin}
            onWriteReview={handleWriteReview}
            reviews={reviews}
            cart={cart}
            addToCart={addToCart}
            updateQuantity={updateQuantity}
            reloadCart={loadCartFromBackend}
          />
        );
    }
  };

  return (
    <ProfileProvider>
      <div className="App">
        {renderPage()}
        
        {/* Review Modal */}
        {showReviewModal && (
          <ReviewModal
            onClose={handleCloseReviewModal}
            onReviewSubmit={handleReviewSubmit}
          />
        )}
      </div>
    </ProfileProvider>
  );
}

export default App;