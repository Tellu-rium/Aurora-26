import './App.css'
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Navbar from './components/Navbar.jsx';

// Import pages
import Home from './pages/Home';
import AboutUs from './pages/policies/About';
import ContactUs from './pages/policies/Contact';
import TermsAndConditions from './pages/policies/Termsandconditions';
import RefundPolicy from './pages/policies/Refund';

// Layout component with Header and Footer
const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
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
        element: <Home />  //temporarily chnaged to workshop itll be home here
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
  }
]);


import Workshops from './pages/Workshops'
function App() {
  return <RouterProvider router={router} />;
}

export default App
