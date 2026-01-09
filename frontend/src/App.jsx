<<<<<<< HEAD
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
  }
]);

function App() {
  return <RouterProvider router={router} />;
=======
import HackthonTeamPage from "./pages/HackathonTeamPage"
import SpeakerPage from "./pages/SpeakerPage"
import HackathonForm from './components/HackathonForm'

export default function App() {

    return (
    <>
        <HackathonForm mode={"create"}/>
    </>
    )
>>>>>>> ca68ebcc5c0e8cd0496d1f0e0f6328ed4603d129
}
