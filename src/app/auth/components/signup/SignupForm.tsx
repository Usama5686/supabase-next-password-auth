//src/app/auth/components/signup/SignupForm.tsx

"use client";
import { showAlert } from "@/app/features/alert/alertSlice";
import { useAppDispatch } from "@/app/hooks";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signup } from "../../signup/actions/signup";
import TextHeading from "@/components/ui/TextHeading";

function SignupForm() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const [signingUp, setSigningUp] = useState<boolean>(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    setSigningUp(true);
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    if (formData.get("password") !== formData.get("confirm password")) {
      dispatch(showAlert({ type: "error", message: "Passwords do not match" }));
      setSigningUp(false);
      return;
    }

    const res = await signup(formData);

    if (res.ok) {
      dispatch(showAlert({ type: "success", message: res.message }));
      router.push("/protected");
    } else {
      dispatch(showAlert({ type: "error", message: res.message }));
      setSigningUp(false);
    }

    // Handle login logic here
  };
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center font-sans text-sm">
      <form
        onSubmit={handleSignup}
        className="m-6 flex max-w-sm flex-col items-center gap-4 rounded-lg p-6 shadow-lg"
      >
        <TextHeading title="SignUp Form" />

        <div className="w-full">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="mail@gmail.com"
            className="input"
            // readOnly
            // defaultValue={"sightcare.pk@gmail.com"}
            // disabled={signingUp}
            required
          />
        </div>
        <div className="w-full">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            className="input"
            // readOnly
            // defaultValue={"123456"}
            // disabled={signingUp}
            required
          />
        </div>
        <div className="w-full">
          <label htmlFor="confirm password">Confirm Password</label>
          <input
            id="confirm password"
            type="password"
            name="confirm password"
            className="input"
            // readOnly
            // defaultValue={"123456"}
            // disabled={signingUp}
            required
          />
        </div>

        <button
          disabled={signingUp}
          type="submit"
          className="btn btn-neutral w-full rounded-sm"
        >
          {signingUp ? "Signing Up…" : "Sign Up"}
        </button>
        <p>
          Already have an account?{" "}
          <Link href="/auth/login" className="text-info">
            Login.
          </Link>
        </p>
      </form>
    </div>
  );
}

export default SignupForm;
