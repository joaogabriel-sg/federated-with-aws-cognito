import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthCallback } from "./pages/auth-callback";
import { SignIn } from "./pages/sign-in";
import { Home } from "./pages/home";
import { Toaster } from "./components/ui/sonner";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth/sign-in" element={<SignIn />} />
        <Route path="/auth/callback" element={<AuthCallback />} />
      </Routes>
      <Toaster />
    </BrowserRouter>
  );
}
