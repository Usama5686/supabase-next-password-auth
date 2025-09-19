// src/app/auth/components/update-password/UpdatePasswordForm.tsx
"use client";

import { showAlert } from "@/app/features/alert/alertSlice";
import { useAppDispatch } from "@/app/hooks";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { updatePassword } from "../../update-password/actions/updatePassword";
import TextHeading from "@/components/ui/TextHeading";

function UpdatePasswordForm({ code }: { code: string }) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [updating, setUpdating] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUpdating(true);
    const fd = new FormData(e.currentTarget as HTMLFormElement);
    fd.set("code", code); // pass code to server
    const res = await updatePassword(fd);

    if (res.ok) {
      dispatch(showAlert({ type: "success", message: res.message }));
      router.push("/auth/login");
    } else {
      dispatch(showAlert({ type: "error", message: res.message }));
      setUpdating(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center font-sans text-sm">
      <form
        onSubmit={handleSubmit}
        className="m-6 flex max-w-sm flex-col items-center gap-4 rounded-lg p-6 shadow-lg"
      >
        <TextHeading title="Update-Password Form" />
        <div className="w-full">
          <label htmlFor="password">New Password</label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="New Password"
            className="input"
            disabled={updating || updating}
            required
            autoComplete="new-password"
          />
        </div>

        <button
          disabled={updating}
          type="submit"
          className="btn btn-neutral w-full rounded-sm"
        >
          {updating ? "Updating..." : "Update Password"}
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

export default UpdatePasswordForm;
