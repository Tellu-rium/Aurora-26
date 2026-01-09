import './App.css'
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Header from './components/Header';
import Footer from './components/Footer';

// Import pages
import Home from './pages/Home';
import AboutUs from './pages/policies/About';
import ContactUs from './pages/policies/Contact';
import TermsAndConditions from './pages/policies/Termsandconditions';
import RefundPolicy from './pages/policies/Refund';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPass from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';

// Layout component with Header and Footer
const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

// Router configuration
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />
      },
      {
        path: "/about",
        element: <AboutUs />
      },
      {
        path: "/contact",
        element: <ContactUs />
      },
      {
        path: "/terms",
        element: <TermsAndConditions />
      },
      {
        path: "/refund",
        element: <RefundPolicy />
      }
    ]
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/register",
    element: <Register />
  },
  {
    path: "/forgotpassword",
    element: <ForgotPass />
  },
  {
    path: "/reset-password/:token", 
    element: <ResetPassword />
  }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App
