import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../app/store";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { Eye, EyeOff, User, Mail, Lock } from "lucide-react";
import { signupUser } from "../features/authSlice";

// Import your signup thunk here
// import { signupUser } from "../features/authSlice";

export default function Signup() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const { status, error } = useSelector((state: RootState) => state.auth);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [address, setAddress] = useState("");
  const [addressError, setAddressError] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const [touched, setTouched] = useState({
    name: false,
    email: false,
    password: false,
    confirmPassword: false,
    address: false,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      if (touched.name) {
        setNameError(!name.trim() ? "Name is required" : "");
      }

      if (touched.email) {
        if (!email.trim()) {
          setEmailError("Email is required");
        } else if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
          setEmailError("Enter a valid email");
        } else {
          setEmailError("");
        }
      }

      if (touched.password) {
        if (!password) {
          setPasswordError("Password is required");
        } else if (password.length < 6) {
          setPasswordError("Password must be at least 6 characters");
        } else {
          setPasswordError("");
        }
      }

      if (touched.confirmPassword) {
        if (!confirmPassword) {
          setConfirmPasswordError("Please confirm your password");
        } else if (password !== confirmPassword) {
          setConfirmPasswordError("Passwords do not match");
        } else {
          setConfirmPasswordError("");
        }
      }

      if (touched.address) {
        if (!address.trim()) {
          setAddressError("Address is required");
        } else if (address.trim().length < 5) {
          setAddressError("Address must be at least 5 characters");
        } else if (address.trim().length > 200) {
          setAddressError("Address cannot exceed 200 characters");
        } else {
          setAddressError("");
        }
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [name, email, password, confirmPassword, address, touched]);

  function clearFields() {
    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setAddress("");
    setTouched({
      name: false,
      email: false,
      password: false,
      confirmPassword: false,
      address: false,
    });
    setNameError("");
    setEmailError("");
    setPasswordError("");
    setConfirmPasswordError("");
    setAddressError("");
  }

  async function handleSignup() {
    let valid = true;

    if (!name.trim()) {
      setNameError("Name is required");
      valid = false;
    }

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

    if (!confirmPassword) {
      setConfirmPasswordError("Please confirm your password");
      valid = false;
    } else if (password !== confirmPassword) {
      setConfirmPasswordError("Passwords do not match");
      valid = false;
    }

    if (!address.trim()) {
      setAddressError("Address is required");
      valid = false;
    } else if (address.trim().length < 5) {
      setAddressError("Address must be at least 5 characters");
      valid = false;
    } else if (address.trim().length > 200) {
      setAddressError("Address cannot exceed 200 characters");
      valid = false;
    }

    if (!valid) return;

    try {
      const user = await dispatch(
        signupUser({
          name,
          email,
          password,
          address: address.trim(),
        }),
      ).unwrap();
      console.log("Logged in:", user);
      toast.success(`Welcome , ${user.name}!`);
      navigate("/");
    } catch (error: unknown) {
  console.log("Error now:", error);

  let errorMsg = "Signup failed";

if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    errorMsg = error.message;
  }

  toast.error(errorMsg);
}finally {
      clearFields();
    }
  }

  const inputClass =
    "mt-2 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-white/80 bg-white/90 p-8 shadow-xl shadow-slate-200/60 backdrop-blur-sm sm:p-10">
        <h1 className="text-2xl font-bold text-gray-900">Create an account</h1>

        <p className="mt-2 text-sm text-gray-500">
          Join us and start shopping today!
        </p>

        {error && <p className="mt-3 text-sm text-red-500">{error}</p>}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSignup();
          }}
          className="mt-6 space-y-4"
        >
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Full Name
            </label>

            <div className="relative">
              <User
                size={18}
                className="absolute left-3 top-4 mt-1 text-gray-400"
              />

              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setTouched((prev) => ({ ...prev, name: true }));
                }}
                placeholder="Enter your name"
                className={`${inputClass} pl-10`}
              />
            </div>

            {nameError && (
              <p className="mt-1 text-sm text-red-500">{nameError}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>

            <div className="relative">
              <Mail
                size={18}
                className="absolute left-3 top-4 mt-1 text-gray-400"
              />

              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setTouched((prev) => ({ ...prev, email: true }));
                }}
                placeholder="Enter your email"
                className={`${inputClass} pl-10`}
              />
            </div>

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
              <Lock
                size={18}
                className="absolute left-3 top-4 mt-1 text-gray-400"
              />

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setTouched((prev) => ({
                    ...prev,
                    password: true,
                  }));
                }}
                placeholder="Create a password"
                className={`${inputClass} pl-10 pr-11`}
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 mt-1 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            {passwordError && (
              <p className="mt-1 text-sm text-red-500">{passwordError}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Confirm Password
            </label>

            <div className="relative">
              <Lock
                size={18}
                className="absolute left-3 top-4 mt-1 text-gray-400"
              />

              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setTouched((prev) => ({
                    ...prev,
                    confirmPassword: true,
                  }));
                }}
                placeholder="Re-enter your password"
                className={`${inputClass} pl-10 pr-11`}
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 mt-1 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                aria-label={
                  showConfirmPassword ? "Hide password" : "Show password"
                }
              >
                {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            {confirmPasswordError && (
              <p className="mt-1 text-sm text-red-500">
                {confirmPasswordError}
              </p>
            )}
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Address
            </label>

            <textarea
              value={address}
              onChange={(e) => {
                setAddress(e.target.value);
                setTouched((prev) => ({ ...prev, address: true }));
              }}
              placeholder="Enter your full address"
              maxLength={200}
              rows={3}
              className={`${inputClass} resize-none`}
            />

            {addressError && (
              <p className="mt-1 text-sm text-red-500">{addressError}</p>
            )}

            <p className="mt-1 text-xs text-gray-400">
              {address.length}/200 characters
            </p>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md active:translate-y-0 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-sm"
          >
            {status === "loading" ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-blue-600 hover:text-blue-700"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
