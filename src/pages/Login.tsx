import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { loginUser } from "../features/authSlice";
import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import type { AppDispatch } from "../app/store";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { Eye, EyeOff } from "lucide-react";

export default function Login() {
  const { status, error } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [emailTouched, setEmailTouched] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  function clearFields() {
    setEmail("");
    setPassword("");
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      if (emailTouched) {
        if (!email.trim()) {
          setEmailError("Email is required");
        } else if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
          setEmailError("Enter a valid email");
        } else {
          setEmailError("");
        }
      }

      if (passwordTouched) {
        if (!password) {
          setPasswordError("Password is required");
        } else if (password.length < 6) {
          setPasswordError("Password must be at least 6 characters");
        } else {
          setPasswordError("");
        }
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [email, password, emailTouched, passwordTouched]);

  async function handleLogin() {
    let valid = true;

    if (!email.trim()) {
      setEmailError("Email is required");
      valid = false;
    } else if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setEmailError("Enter a valid email");
      valid = false;
    }

    if (!password) {
      setPasswordError("Password is required");
      valid = false;
    } else if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters");
      valid = false;
    }

    if (!valid) {
      clearFields();
      return;
    }

    // Dispatch loginUser thunk here later
    try {
      const user = await dispatch(loginUser({ email, password })).unwrap();

      console.log("Logged in:", user);
      toast.success(`Welcome back, ${user.email}!`);
      navigate("/");
    } catch (error: unknown) {
      console.log("Login failed:", error);
      const errorMsg =
        typeof error === "object" && error !== null && "message" in error
          ? String(error.message)
          : "Login failed";
      toast.error(errorMsg);
    } finally {
      clearFields();
    }
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-white/80 bg-white/90 p-8 shadow-xl shadow-slate-200/60 backdrop-blur-sm sm:p-10">
        <h1 className="text-2xl font-bold text-gray-900">Welcome back</h1>

        <p className="mt-2 text-sm text-gray-500">Login to your account</p>
        {error && <p className="text-sm text-red-500">{error}</p>}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleLogin();
          }}
          className="mt-6 space-y-5"
        >
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setEmailTouched(true);
              }}
              placeholder="Enter your email"
              className="mt-2 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            {emailError && (
              <p className="mt-1 text-sm text-red-500">{emailError}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setPasswordTouched(true);
                }}
                placeholder="Enter your password"
                className="mt-2 w-full rounded-lg border border-gray-300 px-3 py-2 pr-11 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-7 -translate-y-1/2 text-gray-400 transition hover:text-gray-700"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
            {passwordError && (
              <p className="mt-1 text-sm text-red-500">{passwordError}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md active:translate-y-0 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-sm"
          >
            {status === "loading" ? "Logging in..." : "Login"}
          </button>
          <p className="mt-6 text-center text-sm text-gray-500">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-semibold text-blue-600 transition hover:text-blue-700"
            >
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
