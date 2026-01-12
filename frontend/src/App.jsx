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
        element: <Workshops />  //temporarily chnaged to workshop itll be home here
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


import Login from './pages/Login';
import Workshops from './pages/Workshops'
function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Workshops />  //temporarily chnaged to workshop itll be home here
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
    }
  ]);
  return <RouterProvider router={router} />;
}

export default App
