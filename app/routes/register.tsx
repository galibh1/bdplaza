import { Link } from "react-router";
import { Container } from "../components/layout/Container";

export default function RegisterRoute() {
  return (
    <Container>
      <div className="py-16">
        <div className="mx-auto max-w-md rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900">Register</h1>
          <p className="mt-1 text-sm text-gray-600">Placeholder register page (routing only).</p>

          <div className="mt-6 space-y-3">
            <input
              placeholder="Full name"
              className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm outline-none"
            />
            <input
              placeholder="Email"
              className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm outline-none"
            />
            <input
              placeholder="Password"
              type="password"
              className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm outline-none"
            />
            <button className="w-full rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-800">
              Create account
            </button>
          </div>

          <p className="mt-4 text-sm text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-gray-900 hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </Container>
  );
}
