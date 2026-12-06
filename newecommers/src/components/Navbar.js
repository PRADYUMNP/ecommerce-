"use client";

import { useState } from "react";
import Link from "next/link";
import { NAV_LINKS } from "@/data/homeData";
import { useCart } from "@/context/CartContext";

export function SwissLogo({ className = "" }) {
  return (
    <Link
      href="/"
      aria-label="SWISS image Home"
      className={`block select-none ${className}`}
    >
      <div className="flex flex-col leading-none">
        <span className="text-[#4E5761] font-bold tracking-[0.01em] text-[min(3.33vw,64px)] leading-[0.86]">
          SWISS
        </span>
        <div className="flex items-center gap-[min(0.55vw,10px)] mt-[min(0.36vw,7px)]">
          <span className="inline-flex items-center justify-center w-[min(2.14vw,41px)] h-[min(2.14vw,41px)] bg-[#D91E24] shrink-0">
            <svg
              viewBox="0 0 24 24"
              className="w-[56%] h-[56%] fill-white"
              aria-hidden="true"
            >
              <rect x="9.8" y="3.5" width="4.4" height="17" />
              <rect x="3.5" y="9.8" width="17" height="4.4" />
            </svg>
          </span>
          <span className="text-[#4E5761] font-light tracking-[-0.025em] text-[min(3.44vw,66px)] leading-[0.78] -mt-[min(0.3vw,6px)]">
            image
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function Navbar({ variant = "overlay" }) {
  const { cartItems, removeFromCart, updateQty } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const isSolid = variant === "solid";

  return (
    <>
      <header
        className={
          isSolid
            ? "relative w-full max-w-[1920px] mx-auto h-[72px] sm:h-[96px] md:h-[min(10.26vw,197px)] bg-white z-30"
            : "absolute top-0 left-0 right-0 z-30 pointer-events-none"
        }
      >
        <div className="relative w-full max-w-[1920px] mx-auto h-full">
          <div
            className={
              isSolid
                ? "pointer-events-auto absolute top-[min(1.35vw,26px)] left-[min(3.28vw,63px)]"
                : "pointer-events-auto absolute top-[min(2.9vw,56px)] left-[min(3.125vw,60px)]"
            }
          >
            <SwissLogo />
          </div>

          <nav
            aria-label="Primary Navigation"
            className={
              isSolid
                ? "pointer-events-auto absolute top-[min(2.86vw,55px)] right-[min(5.8vw,112px)] flex items-center gap-[min(1.65vw,32px)]"
                : "pointer-events-auto absolute top-[min(4.45vw,85px)] right-[min(5.36vw,103px)] flex items-center gap-[min(1.65vw,32px)]"
            }
          >
            <div className="hidden md:flex items-center gap-[min(1.72vw,33px)]">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-[#4E5761] hover:text-[#1F2429] text-[min(1.04vw,20px)] font-medium tracking-[0.03em] uppercase transition-colors whitespace-nowrap"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-[min(1.05vw,20px)] ml-[min(0.4vw,8px)]">
              <button
                type="button"
                onClick={() => setAccountOpen(true)}
                aria-label="Account"
                className="text-[#4E5761] hover:text-[#1F2429] transition-colors p-0.5"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-[20px] h-[20px] md:w-[min(1.45vw,28px)] md:h-[min(1.45vw,28px)]"
                >
                  <circle cx="12" cy="7.5" r="3.8" />
                  <path d="M5.2 19.8c0-3.2 3.05-5.6 6.8-5.6s6.8 2.4 6.8 5.6" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => setCartOpen(true)}
                aria-label="Shopping Cart"
                className="relative text-[#4E5761] hover:text-[#1F2429] transition-colors p-0.5"
              >
                <svg
                  viewBox="0 0 28 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-[22px] h-[20px] md:w-[min(1.72vw,33px)] md:h-[min(1.45vw,28px)]"
                >
                  <path d="M1.5 3h3.4l2.4 11.2a1.2 1.2 0 0 0 1.2.95h12.6a1.2 1.2 0 0 0 1.15-.87L24.8 6.5H6.2" />
                  <line x1="10.2" y1="6.5" x2="10.2" y2="15.1" />
                  <line x1="15.2" y1="6.5" x2="15.2" y2="15.1" />
                  <line x1="20.2" y1="6.5" x2="20.2" y2="15.1" />
                  <line x1="7.2" y1="10.8" x2="23.5" y2="10.8" />
                  <circle cx="10.2" cy="19.5" r="1.5" />
                  <circle cx="20.2" cy="19.5" r="1.5" />
                </svg>
                {totalCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-[#D91E24] text-white text-[11px] font-medium rounded-full min-w-[18px] h-[18px] px-1 flex items-center justify-center">
                    {totalCount}
                  </span>
                )}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                <h2 className="text-xl font-medium text-[#4E5761]">
                  Your Bag ({totalCount})
                </h2>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  className="text-gray-500 hover:text-gray-800 text-2xl leading-none"
                  aria-label="Close bag"
                >
                  &times;
                </button>
              </div>

              {cartItems.length === 0 ? (
                <p className="text-sm text-[#5A626A] mt-8 text-center">
                  Your bag is currently empty. Use + QUICK ADD on any product to add it.
                </p>
              ) : (
                <ul className="divide-y divide-gray-100 mt-4 max-h-[65vh] overflow-y-auto">
                  {cartItems.map((item) => (
                    <li key={item.id} className="py-4 flex items-center gap-4">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-16 h-16 object-contain border border-gray-100 rounded p-1"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-[#7F7F7F]">{item.range}</p>
                        <p className="text-sm font-medium text-[#4E5761] truncate">
                          {item.title.replace("\n", " ")}
                        </p>
                        <p className="text-sm text-[#4E5761] mt-1">${item.price}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, item.qty - 1)}
                          className="w-6 h-6 border border-gray-300 rounded text-sm flex items-center justify-center"
                        >
                          -
                        </button>
                        <span className="text-sm w-4 text-center">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, item.qty + 1)}
                          className="w-6 h-6 border border-gray-300 rounded text-sm flex items-center justify-center"
                        >
                          +
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="text-xs text-gray-400 hover:text-red-500 ml-1"
                        >
                          Remove
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-gray-200 pt-4">
              <div className="flex justify-between text-base font-medium text-[#4E5761] mb-4">
                <span>Subtotal</span>
                <span>${totalPrice}</span>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="w-full py-3 bg-[#4E5761] text-white text-sm tracking-wider uppercase rounded hover:bg-[#3A4149] transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}

      {accountOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setAccountOpen(false)}
        >
          <div
            className="bg-white rounded-xl max-w-sm w-full p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-medium text-[#4E5761]">Account</h2>
              <button
                type="button"
                onClick={() => setAccountOpen(false)}
                className="text-gray-500 hover:text-gray-800 text-xl"
              >
                &times;
              </button>
            </div>
            <p className="text-sm text-[#5A626A] mb-4">
              Sign in to access your Swiss Image orders and saved skincare routine.
            </p>
            <button
              type="button"
              onClick={() => setAccountOpen(false)}
              className="w-full py-2.5 bg-[#4E5761] text-white text-sm rounded hover:bg-[#3A4149] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
