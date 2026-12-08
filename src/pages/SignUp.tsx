import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../app/store";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { User, Mail } from "lucide-react";
import { signupUser } from "../features/authSlice";

import SignupHeader from "../components/signup/SignUpHeader";
import SignupInput from "../components/signup/SignUpInput";
import PasswordInput from "../components/signup/PasswordInput";
import SignupFooter from "../components/signup/SignUpFooter";

export default function Signup() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const { status, isAuthenticated } = useSelector(
    (state: RootState) => state.auth,
  );

  useEffect(() => {
    console.log("auth", isAuthenticated);
    if (isAuthenticated) {
      navigate("/home", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Password visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Validation errors
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Touched fields
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    password: false,
    confirmPassword: false,
  });

  // Debounced validation
  useEffect(() => {
    const timer = setTimeout(() => {
      const nextErrors = { ...errors };

      if (touched.name) {
        nextErrors.name = !name.trim() ? "Name is required" : "";
      }

      if (touched.email) {
        nextErrors.email = !email.trim()
          ? "Email is required"
          : !/^\S+@\S+\.\S+$/.test(email.trim())
            ? "Enter a valid email"
            : "";
      }

      if (touched.password) {
        nextErrors.password = !password
          ? "Password is required"
          : password.length < 6
            ? "Password must be at least 6 characters"
            : "";
      }

      if (touched.confirmPassword) {
        nextErrors.confirmPassword = !confirmPassword
          ? "Please confirm your password"
          : password !== confirmPassword
            ? "Passwords do not match"
            : "";
      }

      setErrors(nextErrors);
    }, 300);

    return () => clearTimeout(timer);
  }, [name, email, password, confirmPassword, touched, errors]);

  // Mark a field as touched
  const touchField = (field: keyof typeof touched) => {
    setTouched((prev) => ({
      ...prev,
      [field]: true,
    }));
  }; //#TODO understand

  // Validate all fields before submission
  function validateForm() {
    const nextErrors = {
      name: !name.trim() ? "Name is required" : "",

      email: !email.trim()
        ? "Email is required"
        : !/^\S+@\S+\.\S+$/.test(email.trim())
          ? "Enter a valid email"
          : "",

      password: !password
        ? "Password is required"
        : password.length < 6
          ? "Password must be at least 6 characters"
          : "",

      confirmPassword: !confirmPassword
        ? "Please confirm your password"
        : password !== confirmPassword
          ? "Passwords do not match"
          : "",
    };

    setErrors(nextErrors);

    setTouched({
      name: true,
      email: true,
      password: true,
      confirmPassword: true,
    });

    return !Object.values(nextErrors).some(Boolean); //#TODO
  }

  async function handleSignup() {
    if (!validateForm()) return;

    try {
      const user = await dispatch(
        signupUser({
          name: name.trim(),
          email: email.trim(),
          password,
        }),
      ).unwrap();

      toast.success(`Welcome, ${user.name}!`);

      navigate("/home");
    } catch (error: unknown) {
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
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FFF8F5] px-4 py-5">
      <div className="w-full max-w-md rounded-2xl border border-orange-100 bg-white p-5 shadow-xl shadow-orange-100/60 sm:p-10">
        <SignupHeader />

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSignup();
          }}
          className="mt-4 space-y-3"
        >
          <SignupInput
            label="Full Name"
            value={name}
            placeholder="Enter your name"
            icon={User}
            error={errors.name}
            onChange={(value) => {
              setName(value);
              touchField("name");
            }}
          />

          <SignupInput
            label="Email"
            type="email"
            value={email}
            placeholder="Enter your email"
            icon={Mail}
            error={errors.email}
            onChange={(value) => {
              setEmail(value);
              touchField("email");
            }}
          />

          <PasswordInput
            label="Password"
            value={password}
            placeholder="Create a password"
            error={errors.password}
            showPassword={showPassword}
            onChange={(value) => {
              setPassword(value);
              touchField("password");
            }}
            onToggle={() => setShowPassword((prev) => !prev)}
          />

          <PasswordInput
            label="Confirm Password"
            value={confirmPassword}
            placeholder="Re-enter your password"
            error={errors.confirmPassword}
            showPassword={showConfirmPassword}
            onChange={(value) => {
              setConfirmPassword(value);
              touchField("confirmPassword");
            }}
            onToggle={() => setShowConfirmPassword((prev) => !prev)}
          />

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full rounded-lg bg-[#FF593D] py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ed4930] hover:shadow-md active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "loading" ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <SignupFooter />
      </div>
    </div>
  );
}
