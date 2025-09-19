//src/app/auth/components/login/LoginForm.tsx

"use client";
import { showAlert } from "@/app/features/alert/alertSlice";
import { useAppDispatch } from "@/app/hooks";
import { useState } from "react";
import { login } from "../../login/actions/login";
import { useRouter } from "next/navigation";
import Link from "next/link";
import TextHeading from "@/components/ui/TextHeading";

function LoginForm() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [loggingIn, setLoggingIn] = useState<boolean>(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoggingIn(true);
    const formData = new FormData(e.currentTarget as HTMLFormElement);

    const res = await login(formData);

    if (res.ok) {
      dispatch(showAlert({ type: "success", message: res.message }));
      router.push("/");
    } else {
      dispatch(showAlert({ type: "error", message: res.message }));
      setLoggingIn(false);
    }

    // Handle login logic here
  };
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center font-sans text-sm">
      <form
        onSubmit={handleLogin}
        className="m-6 flex max-w-sm flex-col items-center gap-4 rounded-lg p-6 shadow-lg"
      >
        <TextHeading title={"Login Form"} />

        <div className="w-full">
          <label className="" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="mail@gmail.com"
            className="input"
            disabled={loggingIn}
            required
          />
        </div>
        <div className="w-full">
          <label className="" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            type="password"
            name="password"
            className="input"
            disabled={loggingIn}
            required
          />
          <div className="flex justify-end">
            <Link href="/auth/forget-password" className="text-info">
              Forget password.
            </Link>{" "}
          </div>
        </div>
        <button
          disabled={loggingIn}
          type="submit"
          className="btn btn-neutral w-full rounded-sm"
        >
          {loggingIn ? "Logging in…" : "Log in"}
        </button>
        <div className="space-y-1 text-center">
          <p>
            Dont have an account?{" "}
            <Link href="/auth/signup" className="text-info">
              Create one.
            </Link>{" "}
          </p>
          {/* <p>
            Resend confirmation email.{" "}
            <Link href="/auth/confirm" className="text-info">
              Create here.
            </Link>{" "}
          </p> */}
        </div>
      </form>
    </div>
  );
}

export default LoginForm;
