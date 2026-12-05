import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import AppLayout from "./pages/AppLayout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import LandingPage from './pages/LandingPage'
import AuthInitializer from "./components/AuthInitializer";
import ProtectedLayout from "./components/ProtectedLayout";

function About() {
  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
        About
      </h1>
      <p className="mt-2 text-sm text-gray-500">
        Learn more about this application.
      </p>
    </div>
  );
}

function Contact() {
  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
        Contact
      </h1>
      <p className="mt-2 text-sm text-gray-500">Get in touch with us.</p>
    </div>
  );
}

function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center">
      <h1 className="text-3xl font-bold tracking-tight text-gray-900">404</h1>

      <p className="mt-2 text-sm text-gray-500">
        The page you're looking for doesn't exist.
      </p>

      <Link
        to="/"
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
      <Toaster
        position="bottom-left"
        reverseOrder={false}
        toastOptions={{
          duration: 3500,
          style: {
            background: "#ffffff",
            color: "#334155",
            border: "1px solid #e5e7eb",
            borderLeft: "8px solid #16a34a",
            borderRadius: "6px",
            padding: "18px 20px",
            fontSize: "16px",
            fontWeight: "500",
            boxShadow: "0 4px 15px rgba(0,0,0,0.12)",
          },
          success: {
            iconTheme: {
              primary: "#16a34a",
              secondary: "#ffffff",
            },
          },
          error: {
            style: {
              borderLeft: "8px solid #dc2626",
            },
            iconTheme: {
              primary: "#dc2626",
              secondary: "#ffffff",
            },
          },
        }}
      />

      <Routes>
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        {/* <Route element={<AuthInitializer />}> */}
          {/* <Route element={<ProtectedLayout />}> */}
            <Route element={<AppLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          {/* </Route> */}
        {/* </Route> */}
      </Routes>
    </BrowserRouter>
  );
}
