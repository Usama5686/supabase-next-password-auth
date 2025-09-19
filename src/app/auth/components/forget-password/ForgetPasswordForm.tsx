//src/app/auth/components/forget-password/ForgetPasswordForm.tsx

"use client";
import { showAlert } from "@/app/features/alert/alertSlice";
import { useAppDispatch } from "@/app/hooks";
import { useState } from "react";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { forgetPassword } from "../../forget-password/actions/forget-password";
import TextHeading from "@/components/ui/TextHeading";

function ForgetPasswordForm() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [forgetState, setForgetState] = useState<boolean>(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    setForgetState(true);
    const formData = new FormData(e.currentTarget as HTMLFormElement);

    const res = await forgetPassword(formData);

    if (res.ok) {
      dispatch(showAlert({ type: "success", message: res.message }));
      console.log(res.check);
      router.push("/auth/login");
    } else {
      dispatch(showAlert({ type: "error", message: res.message }));
      setForgetState(false);
    }

    // Handle login logic here
  };
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center font-sans text-sm">
      <form
        onSubmit={handleLogin}
        className="m-6 flex max-w-sm flex-col items-center gap-4 rounded-lg p-6 shadow-lg"
      >
        <TextHeading title={"Forget Password"} />

        <div className="w-full">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="forget-mail@gmail.com"
            className="input"
            disabled={forgetState}
            required
          />
        </div>

        <button
          disabled={forgetState}
          type="submit"
          className="btn btn-neutral w-full rounded-sm"
        >
          {forgetState ? "Sending…" : "Send Request"}
        </button>
        <div className="space-y-1 text-center">
          <p>
            Dont have an account?{" "}
            <Link href="/auth/signup" className="text-info">
              Create one.
            </Link>{" "}
          </p>
        </div>
      </form>
    </div>
  );
}

export default ForgetPasswordForm;
