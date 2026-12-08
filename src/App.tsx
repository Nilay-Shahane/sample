import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import AppLayout from "./pages/AppLayout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import LandingPage from "./pages/LandingPage";
import AuthInitializer from "./components/AuthInitializer";
import ProtectedLayout from "./components/ProtectedLayout";
import ProductDetails from "./pages/ProductDetails";
import About from "./pages/About";
import Contact from "./pages/Contact";
import CustomToaster from "./components/CustomToaster";
import Cart from "./pages/Cart";
import Checkout from "./pages/CheckOut";
import OrderSuccess from "./pages/OrderSuccess";
import Profile from "./pages/Profile";

function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center">
      <h1 className="text-2xl font-bold tracking-tight text-gray-900">404</h1>

      <p className="mt-2 text-sm text-gray-500">
        The page you're looking for doesn't exist.
      </p>

      <Link
        to="/home"
        className="mt-5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
      >
        Go back home
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CustomToaster />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route element={<AuthInitializer />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />

          <Route element={<ProtectedLayout />}>
            <Route element={<AppLayout />}>
              <Route path="/home" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order-success" element={<OrderSuccess />} />
            </Route>
          </Route>
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
