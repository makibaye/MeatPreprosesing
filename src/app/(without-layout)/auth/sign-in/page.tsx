import Signin from "@/components/Auth/Signin";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function SignIn() {
  return (
    <div className="flex min-h-screen items-stretch">
      {/* Right side: Beautiful visual panel with background image */}
      <div className="relative hidden w-1/2 overflow-hidden xl:block">
        <Image
          src="https://thumbs.dreamstime.com/b/herd-caws-picture-showing-sitting-green-field-grazing-grass-60466555.jpg"
          alt="Meat Processing Facility"
          fill
          priority
          className="object-cover"
        />
        {/* Dark gradient overlay for text readability and premium aesthetic */}
        <div className="absolute inset-0 bg-gradient-to-tr from-dark/90 via-dark/70 to-transparent"></div>

        {/* Content on top of background */}
        <div className="relative flex h-full flex-col justify-between p-15 text-white z-10">
          <div>
            <Link className="mb-10 inline-block" href="/">

            </Link>
          </div>

          <div className="max-w-[500px] rounded-2xl border border-white/15 bg-white/10 p-8 backdrop-blur-lg shadow-2xl relative overflow-hidden group">
            {/* Ambient light streak */}
            <div className="absolute -inset-y-12 -left-16 w-32 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 transition-transform duration-1000 group-hover:translate-x-[400px]"></div>

            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
              Meat Processing MS
            </p>
            <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Welcome Back!
            </h1>
            <p className="mb-6 text-sm text-white/70 leading-relaxed">
              Access the management system to monitor production, quality control, inventory, and track processing operations in real-time.
            </p>

            {/* Quick stats / Features */}
            <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white/90">
                  ⚡
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-white/40 font-semibold">Cold Chain</p>
                  <p className="text-xs font-bold text-white">Real-time IoT</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white/90">
                  🛡️
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-white/40 font-semibold">Compliance</p>
                  <p className="text-xs font-bold text-white">Audit Ready</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="text-sm text-white/50">
              © {new Date().getFullYear()} Meat Processing Management System. All rights reserved.
            </p>
          </div>
        </div>
      </div>



      {/* Left side: Sign-in Form */}
      <div className="flex w-full flex-col justify-center bg-white dark:bg-gray-dark xl:w-1/2">
        <div className="mx-auto w-full max-w-[570px] px-6 py-12 sm:px-12.5 xl:py-15">
          <div className="mb-8 block xl:hidden">
            <Link className="inline-block" href="/">
              <Image
                className="hidden dark:block"
                src={"/images/logo/logo.svg"}
                alt="Logo"
                width={176}
                height={32}
              />
              <Image
                className="dark:hidden"
                src={"/images/logo/logo-dark.svg"}
                alt="Logo"
                width={176}
                height={32}
              />
            </Link>
          </div>
          <Signin />
        </div>
      </div>
    </div>
  );
}
