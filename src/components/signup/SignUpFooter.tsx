import { Link } from "react-router-dom";

export default function SignupFooter() {
  return (
    <p className="mt-3 text-center text-sm text-gray-500">
      Already have an account?{" "}
      <Link
        to="/login"
        className="font-semibold text-[#FF593D] transition hover:text-[#ed4930]"
      >
        Login
      </Link>
    </p>
  );
}
