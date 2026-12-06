"use client";

import { useState } from "react";
import Link from "next/link";
import { FOOTER_SHOP_LINKS } from "@/data/homeData";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <footer className="w-full max-w-[1920px] mx-auto bg-[#F4F4F4]">
      {/* Main Footer Columns */}
      <div className="px-6 md:pl-[min(6.25vw,120px)] md:pr-[min(5.36vw,103px)] pt-[min(4.2vw,80px)] pb-[min(4.5vw,86px)]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-10 md:gap-x-6">
          {/* Column 1: Shop + Follow us */}
          <div className="md:col-span-4">
            <h3 className="text-[#888888] font-normal text-[24px] md:text-[min(1.98vw,38px)] leading-tight mb-[min(1.25vw,24px)]">
              Shop
            </h3>
            <ul className="space-y-[min(0.45vw,9px)]">
              {FOOTER_SHOP_LINKS.map((label) => (
                <li key={label}>
                  <Link
                    href={
                      label === "Pure Balance"
                        ? "/pure-balance"
                        : label === "Shop by Concern"
                        ? "/#shop-by-concern"
                        : "/#shop-by-range"
                    }
                    className="text-[#8E8E8E] hover:text-[#4E5761] text-[16px] md:text-[min(1.15vw,22px)] font-normal transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="text-[#888888] font-normal text-[24px] md:text-[min(1.98vw,38px)] leading-tight mt-[min(3.5vw,68px)] mb-[min(1.1vw,20px)]">
              Follow us
            </h3>
            <div className="flex items-center gap-[min(0.625vw,12px)]">
              {/* Facebook */}
              <a
                href="#facebook"
                aria-label="Facebook"
                className="w-[38px] h-[38px] md:w-[min(2.5vw,48px)] md:h-[min(2.5vw,48px)] rounded-full border border-[#8E8E8E] flex items-center justify-center text-[#3D4247] hover:border-[#4E5761] hover:bg-white transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-[46%] h-[46%] fill-current">
                  <path d="M13.6 20v-7.3h2.4l.4-2.9h-2.8V8c0-.8.2-1.4 1.4-1.4h1.5V4.1c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.1H8.2v2.9h2.4V20h3z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="#instagram"
                aria-label="Instagram"
                className="w-[38px] h-[38px] md:w-[min(2.5vw,48px)] md:h-[min(2.5vw,48px)] rounded-full border border-[#8E8E8E] flex items-center justify-center text-[#3D4247] hover:border-[#4E5761] hover:bg-white transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="w-[46%] h-[46%]"
                >
                  <rect x="4" y="4" width="16" height="16" rx="4.2" />
                  <circle cx="12" cy="12" r="3.6" />
                  <circle cx="16.8" cy="7.2" r="0.9" fill="currentColor" stroke="none" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="#youtube"
                aria-label="YouTube"
                className="w-[38px] h-[38px] md:w-[min(2.5vw,48px)] md:h-[min(2.5vw,48px)] rounded-full border border-[#8E8E8E] flex items-center justify-center text-[#3D4247] hover:border-[#4E5761] hover:bg-white transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-[48%] h-[48%] fill-current">
                  <path d="M21.2 8.2s-.2-1.4-.8-2c-.8-.8-1.6-.8-2-.9C15.6 5 12 5 12 5s-3.6 0-6.4.3c-.4.1-1.2.1-2 .9-.6.6-.8 2-.8 2S2.5 9.8 2.5 11.4v1.5c0 1.6.3 3.2.3 3.2s.2 1.4.8 2c.8.8 1.8.8 2.2.9 1.6.1 6.2.2 6.2.2s3.6 0 6.4-.3c.4-.1 1.2-.1 2-.9.6-.6.8-2 .8-2s.3-1.6.3-3.2v-1.5c0-1.6-.3-3.1-.3-3.1zM10.1 14.7V9.3l5.1 2.7-5.1 2.7z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Contact Us + Store Locator */}
          <div className="md:col-span-4">
            <h3 className="text-[#888888] font-normal text-[24px] md:text-[min(1.98vw,38px)] leading-tight mb-[min(1.25vw,24px)]">
              Contact Us
            </h3>
            <p className="text-[#8E8E8E] text-[16px] md:text-[min(1.15vw,22px)] font-normal leading-[1.45]">
              Mail id : xxxxxxxxx
            </p>
            <p className="text-[#8E8E8E] text-[16px] md:text-[min(1.15vw,22px)] font-normal leading-[1.45] mt-[min(0.25vw,5px)]">
              Address : xxxxxxxx
            </p>

            <h3 className="text-[#888888] font-normal text-[24px] md:text-[min(1.98vw,38px)] leading-tight mt-[min(6.4vw,122px)] mb-[min(1.1vw,20px)]">
              Store Locator
            </h3>
            <a
              href="#stores"
              className="text-[#8E8E8E] hover:text-[#4E5761] text-[16px] md:text-[min(1.15vw,22px)] font-normal transition-colors"
            >
              Available in Stores
            </a>
          </div>

          {/* Column 3: Sign-up for Newsletters */}
          <div className="md:col-span-4">
            <h3 className="text-[#888888] font-normal text-[24px] md:text-[min(1.98vw,38px)] leading-tight mb-[min(1.3vw,25px)]">
              Sign-up for Newsletters
            </h3>
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-[min(0.95vw,18px)]"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address for newsletter"
                className="w-[220px] sm:w-[260px] md:w-[min(17.4vw,334px)] h-[38px] md:h-[min(2.4vw,46px)] bg-white border border-[#B2B2B2] px-3 text-[15px] text-[#4E5761] focus:outline-none focus:border-[#4E5761]"
              />
              <button
                type="submit"
                className="text-[#8E8E8E] hover:text-[#4E5761] text-[16px] md:text-[min(1.15vw,22px)] font-normal whitespace-nowrap transition-colors"
              >
                Sign-up
              </button>
            </form>
            {subscribed && (
              <p className="text-xs md:text-sm text-[#4E5761] mt-2">
                Thank you for subscribing!
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Policy Bar */}
      <div className="w-full bg-[#CDCDCD] h-[54px] md:h-[min(3.9vw,75px)] px-6 md:px-[min(5.99vw,115px)] flex items-center justify-end">
        <div className="flex items-center gap-2 text-white text-[14px] md:text-[min(1.15vw,22px)] font-normal">
          <a href="#privacy-policy" className="hover:underline">
            Privacy policy.
          </a>
          <a href="#return-policy" className="hover:underline">
            Return Policy.
          </a>
        </div>
      </div>
    </footer>
  );
}
