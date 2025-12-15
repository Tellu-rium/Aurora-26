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
function App() {
  return (
  <>
    <div className='flex items-center justify-center min-h-screen w-full'>
      <h1 className='text-9xl text-yellow-500'>Aurora-26</h1>
    </div>
  </>
  )
}
export default App
