import { Link } from "react-router-dom";

export default function SignupHeader() {
  return (
    <div>
      <Link to="/home" className="mb-5 inline-flex items-center">
        <span className="text-xl font-extrabold tracking-tight text-gray-900">
          samaan<span className="text-[#FF593D]">.</span>
        </span>
      </Link>

      <h1 className="text-2xl font-bold tracking-tight text-gray-900">
        Create an account
      </h1>

      <p className="mt-2 text-sm text-gray-500">
        Join us and start shopping today!
      </p>
    </div>
  );
}
