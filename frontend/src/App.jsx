// import { Toaster } from "@/components/ui/toaster";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Profile from "./pages/Profile.jsx";
// import AdminLogin from "./pages/AdminLogin.jsx";
// import AdminDashboard from "./pages/AdminDashboard.jsx";

// const queryClient = new QueryClient();

// const App = () => (
//   <QueryClientProvider client={queryClient}>
//     <TooltipProvider>
//       <Toaster />
//       <Sonner />
//       <BrowserRouter>
//         <Routes>
//           <Route path="/" element={<div className="flex items-center justify-center min-h-screen text-2xl">Welcome to Aurora-26</div>} />
//           <Route path="/profile" element={<Profile />} />
//           <Route path="/admin" element={<AdminLogin />} />
//           <Route path="/admin/dashboard" element={<AdminDashboard />} />
//           {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
//           <Route path="*" element={<div className="flex items-center justify-center min-h-screen text-2xl text-red-500">404 - Page Not Found</div>} />
//         </Routes>
//       </BrowserRouter>
//     </TooltipProvider>
//   </QueryClientProvider>
// );
// export default App;

import './App.css'
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Footer from './components/Footer.jsx';
import Navbar from './components/Navbar.jsx';
import Profile from './pages/Profile.jsx';
import CTF from './pages/CtfPage';
import CtfRegisterPage from './pages/CtfRegisterPage';
import CtfPaymentPage from './pages/CtfPaymentPage';
import CtfConfirmation from './components/CtfConfirmation';
import NotFound from './pages/NotFound';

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
import Workshops from './pages/Workshop';
import SpeakerPage from './pages/SpeakerPage';
import SponserPage from './pages/SponsorPage.jsx';
// Import contexts
import { AuthProvider } from './utils/AuthContext';
import { CtfProvider } from './utils/CtfContext';
import HackathonInfo from './pages/HackathonInfo';
import HackathonTeamPage from './pages/HackathonTeamPage';
import Brochure from './pages/Brochure';
import path from 'path';
import Chatbot from './components/Chatbot.jsx';
import AdminLogin from "./pages/AdminLogin.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";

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
        path: "/termsandconditions",
        element: <TermsAndConditions />
      },
      {
        path: "/refund",
        element: <RefundPolicy />
      },
      {
        path: "/profile",
        element: <Profile />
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
  },
  {
    path: "/ctf",
    element: <CTF />
  },
  {
    path: "/ctf/register",
    element: <CtfRegisterPage />
  },
  {
    path: "/ctf/payment",
    element: <CtfPaymentPage />
  },
  {
    path: "/ctf/confirmation",
    element: <CtfConfirmation />
  },
  {
    path: "/workshops",
    element: <Workshops />
  },
  {
    path: "/hackathon",
    element: <HackathonInfo />
  },
  {
    path: "/hackathon-team",
    element: <HackathonTeamPage />
  },
  {
    path: "/brochure",
    element: <Brochure />
  },
  {
    path: "/speakers",
    element: <SpeakerPage />
  },
  {
    path: "/sponsors",
    element: <SponserPage />
  },
  {
    path: "/admin",
    element: <AdminLogin />
  },
  {
    path: "/admin/dashboard",
    element: <AdminDashboard />
  },
  {
    path: "*",
    element: <NotFound />
  }
]);

function App() {
  return (
    <AuthProvider>
      <CtfProvider>
        <Chatbot />
        <RouterProvider router={router} />
      </CtfProvider>
    </AuthProvider>
  );
}

export default App
