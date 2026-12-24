"use client";

import Link from "next/link";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { useLogout } from "@/features/auth/hooks/use-logout";
import { dashboardPathByRole, type AuthUser } from "@/features/auth/types";
import { getApiErrorMessage } from "@/lib/api-error";

type ProfileDropdownProps = {
  user: AuthUser;
};

function getMenuItems(menu: HTMLDivElement | null) {
  if (!menu) {
    return [];
  }

  return Array.from(
    menu.querySelectorAll<HTMLElement>('[role="menuitem"]:not([disabled])'),
  );
}

export function ProfileDropdown({ user }: ProfileDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const focusOnOpenRef = useRef<"first" | "last">("first");
  const logoutMutation = useLogout();
  const menuId = useId();
  const dashboardHref = dashboardPathByRole[user.role];
  const initial = user.name.trim().charAt(0).toUpperCase() || "U";

  function openMenu(focusTarget: "first" | "last" = "first") {
    focusOnOpenRef.current = focusTarget;
    setIsOpen(true);
  }

  function closeMenu() {
    setIsOpen(false);
  }

  // Move focus into the menu when it opens.
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const menuItems = getMenuItems(menuRef.current);
    const target =
      focusOnOpenRef.current === "last"
        ? menuItems[menuItems.length - 1]
        : menuItems[0];

    target?.focus();
  }, [isOpen]);

  // Close the menu when the user clicks outside of it.
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  function handleTriggerKeyDown(
    event: ReactKeyboardEvent<HTMLButtonElement>,
  ) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      openMenu("first");
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      openMenu("last");
    } else if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      closeMenu();
    }
  }

  function handleMenuKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    const menuItems = getMenuItems(menuRef.current);

    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu();
      triggerRef.current?.focus();
      return;
    }

    if (event.key === "Tab") {
      closeMenu();
      triggerRef.current?.focus();
      return;
    }

    if (menuItems.length === 0) {
      return;
    }

    const currentIndex = menuItems.findIndex(
      (item) => item === document.activeElement,
    );
    let nextIndex: number | null = null;

    if (event.key === "ArrowDown") {
      nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % menuItems.length;
    } else if (event.key === "ArrowUp") {
      nextIndex =
        currentIndex <= 0 ? menuItems.length - 1 : currentIndex - 1;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = menuItems.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      menuItems[nextIndex]?.focus();
    }
  }

  function handleLogout() {
    if (logoutMutation.isPending) {
      return;
    }

    logoutMutation.mutate();
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        aria-label={`${isOpen ? "Close" : "Open"} profile menu for ${user.name}`}
        onClick={() => {
          if (isOpen) {
            closeMenu();
          } else {
            if (!logoutMutation.isPending) {
              logoutMutation.reset();
            }
            openMenu("first");
          }
        }}
        onKeyDown={handleTriggerKeyDown}
        className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white p-1 pr-2 text-sm text-zinc-800 shadow-sm transition hover:border-yellow-300 hover:bg-yellow-50/60 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40 sm:pr-2.5"
      >
        {user.avatar ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={user.avatar}
              alt=""
              className="h-8 w-8 rounded-full object-cover"
            />
          </>
        ) : (
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-400 text-sm font-bold text-zinc-950"
          >
            {initial}
          </span>
        )}
        <span className="hidden max-w-32 truncate font-medium lg:inline">
          {user.name}
        </span>
        <svg
          className={`h-4 w-4 shrink-0 text-zinc-500 transition-transform ${isOpen ? "rotate-180" : ""}`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {isOpen ? (
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-label={`Account menu for ${user.name}`}
          onKeyDown={handleMenuKeyDown}
          className="fixed inset-x-4 top-[4.5rem] z-50 rounded-2xl border border-zinc-200 bg-white p-1.5 shadow-xl shadow-zinc-900/10 sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-72"
        >
          <div className="flex items-center gap-3 px-3 py-3">
            {user.avatar ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={user.avatar}
                  alt=""
                  className="h-10 w-10 shrink-0 rounded-full object-cover"
                />
              </>
            ) : (
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-yellow-400 text-sm font-bold text-zinc-950"
              >
                {initial}
              </span>
            )}
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-zinc-950">
                {user.name}
              </p>
              <p className="truncate text-xs text-zinc-500">{user.email}</p>
            </div>
          </div>

          <div role="separator" className="my-1 border-t border-zinc-100" />

          <div className="space-y-0.5">
            <Link
              href={dashboardHref}
              role="menuitem"
              onClick={closeMenu}
              className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-yellow-50 hover:text-zinc-950 focus-visible:bg-yellow-50 focus-visible:outline-none"
            >
              <svg
                className="h-4 w-4 shrink-0 text-zinc-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25A2.25 2.25 0 0113.5 8.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"
                />
              </svg>
              Dashboard
            </Link>

            <button
              type="button"
              role="menuitem"
              onClick={handleLogout}
              disabled={logoutMutation.isPending}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-zinc-700 transition hover:bg-red-50 hover:text-red-700 focus-visible:bg-red-50 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-70"
            >
              {logoutMutation.isPending ? (
                <>
                  <span
                    className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-red-200 border-t-red-600"
                    aria-hidden="true"
                  />
                  Logging out...
                </>
              ) : (
                <>
                  <svg
                    className="h-4 w-4 shrink-0 text-zinc-500"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9"
                    />
                  </svg>
                  Logout
                </>
              )}
            </button>
          </div>

          {logoutMutation.isError ? (
            <p
              role="alert"
              className="mt-1 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-xs leading-5 text-red-700"
            >
              {getApiErrorMessage(
                logoutMutation.error,
                "Unable to sign out. Please try again.",
              )}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
