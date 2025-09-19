// src/components/ui/GolobalAlert.tsx
"use client";

import * as React from "react";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import {
  hideAlert,
  selectAlertIsOpen,
  selectAlertMessage,
  selectAlertType,
  type AlertType,
} from "@/app/features/alert/alertSlice";

type AlertProps = { autoCloseMs?: number; className?: string };

const typeStyles: Record<
  AlertType,
  { wrap: string; badge: string; title: string }
> = {
  success: {
    wrap: "bg-green-50 dark:bg-green-900/20 border-green-300 dark:border-green-700 text-green-800 dark:text-green-200",
    badge:
      "bg-green-600/10 text-green-700 dark:text-green-200 border border-green-300/60 dark:border-green-700/60",
    title: "text-green-800 dark:text-green-100",
  },
  error: {
    wrap: "bg-red-50 dark:bg-red-900/20 border-red-300 dark:border-red-700 text-red-800 dark:text-red-200",
    badge:
      "bg-red-600/10 text-red-700 dark:text-red-200 border border-red-300/60 dark:border-red-700/60",
    title: "text-red-800 dark:text-red-100",
  },
  warning: {
    wrap: "bg-yellow-50 dark:bg-yellow-900/20 border-yellow-300 dark:border-yellow-700 text-yellow-800 dark:text-yellow-100",
    badge:
      "bg-yellow-600/10 text-yellow-700 dark:text-yellow-200 border border-yellow-300/60 dark:border-yellow-700/60",
    title: "text-yellow-900 dark:text-yellow-100",
  },
  info: {
    wrap: "bg-blue-50 dark:bg-blue-900/20 border-blue-300 dark:border-blue-700 text-blue-800 dark:text-blue-200",
    badge:
      "bg-blue-600/10 text-blue-700 dark:text-blue-200 border border-blue-300/60 dark:border-blue-700/60",
    title: "text-blue-800 dark:text-blue-100",
  },
  null: {
    wrap: "hidden",
    badge: "hidden",
    title: "hidden",
  },
};

export default function GlobalAlert({
  autoCloseMs = 3500,
  className = "",
}: AlertProps) {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector(selectAlertIsOpen);
  const message = useAppSelector(selectAlertMessage);
  const type = useAppSelector(selectAlertType);

  useEffect(() => {
    if (!isOpen || autoCloseMs <= 0) return;
    const id = setTimeout(() => dispatch(hideAlert()), autoCloseMs);
    return () => clearTimeout(id);
  }, [isOpen, autoCloseMs, dispatch]);

  if (!isOpen || !message || type === "null") return null;

  const sty = typeStyles[type];

  return (
    <div
      role={type === "error" || type === "warning" ? "alert" : "status"}
      aria-live="polite"
      className={[
        "fixed right-4 bottom-4 z-50",
        "max-w-[92vw] sm:max-w-md",
        "transition-all duration-200",
        className,
      ].join(" ")}
    >
      <div
        className={[
          "rounded-xl border p-4 shadow-lg",
          "supports-[backdrop-filter]:bg-opacity-90 backdrop-blur",
          sty.wrap,
        ].join(" ")}
      >
        <div className="flex items-start gap-3">
          <span
            className={[
              "inline-flex shrink-0 items-center justify-center rounded-md px-2 py-1 text-xs font-medium",
              sty.badge,
            ].join(" ")}
          >
            {type.toUpperCase()}
          </span>

          <div className="min-w-0 flex-1">
            <p className={["leading-none font-semibold", sty.title].join(" ")}>
              {labelForType(type)}
            </p>
            <p className="mt-1 text-sm leading-relaxed break-words">
              {message}
            </p>
          </div>

          <button
            type="button"
            aria-label="Close alert"
            className="ml-2 inline-flex h-8 w-8 items-center justify-center rounded-md border hover:opacity-80"
            onClick={() => dispatch(hideAlert())}
          >
            <span aria-hidden>×</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function labelForType(t: AlertType) {
  switch (t) {
    case "success":
      return "Success";
    case "error":
      return "Error";
    case "warning":
      return "Warning";
    default:
      return "Info";
  }
}
