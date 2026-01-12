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

import "./App.css";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import Profile from "./pages/Profile.jsx";
import CTF from "./pages/CtfPage";
import CtfRegisterPage from "./pages/CtfRegisterPage";
import CtfPaymentPage from "./pages/CtfPaymentPage";
import CtfConfirmation from "./components/CtfConfirmation";
import HackathonPage from "./pages/hackathonPage.jsx";

// Import pages
import Home from "./pages/Home";
import AboutUs from "./pages/policies/About";
import ContactUs from "./pages/policies/Contact";
import TermsAndConditions from "./pages/policies/Termsandconditions";
import RefundPolicy from "./pages/policies/Refund";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPass from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import HackthonTeamPage from "./pages/HackathonTeamPage";
import SpeakerPage from "./pages/SpeakerPage";

// Import contexts
import { AuthProvider } from "./utils/AuthContext";
import { CtfProvider } from "./utils/CtfContext";
import HackathonTeamPage from "./pages/HackathonTeamPage";
import { Speaker } from "lucide-react";
import TeamDashboard from "./components/TeamDashboard";
import HackathonForm from "./components/HackathonForm";

// Layout component with Header and Footer
const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-20">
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
        element: <Home />, //temporarily chnaged to workshop itll be home here
      },
      {
        path: "/about",
        element: <AboutUs />,
      },
      {
        path: "/contact",
        element: <ContactUs />,
      },
      {
        path: "/terms",
        element: <TermsAndConditions />,
      },
      {
        path: "/refund",
        element: <RefundPolicy />,
      },
      {
        path: "/profile",
        element: <Profile />,
      },
      {
        path: "/hackathon",
        element: <HackathonTeamPage/>,
        // children : [
        //     {
        //         path : "/team_dashboard",
        //         element : <TeamDashboard/>
        //     }
        // ]
      },
      {
        path : "/speakers",
        element : <SpeakerPage/>
      }
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/forgotpassword",
    element: <ForgotPass />,
  },
  {
    path: "/reset-password/:token",
    element: <ResetPassword />,
  },
  {
    path: "/ctf",
    element: <CTF />,
  },
  {
    path: "/ctf/register",
    element: <CtfRegisterPage />,
  },
  {
    path: "/ctf/payment",
    element: <CtfPaymentPage />,
  },
  {
    path: "/ctf/confirmation",
    element: <CtfConfirmation />,
  },
]);

function App() {
  return (
    <AuthProvider>
      <CtfProvider>
        <RouterProvider router={router} />
      </CtfProvider>
    </AuthProvider>
  );
// =======
//     return (
//     <>
//         <HackthonTeamPage />
//     </>
//     )
// >>>>>>> a97b439 (testing)
}

export default App;
