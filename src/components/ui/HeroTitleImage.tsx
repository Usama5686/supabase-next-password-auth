import Image from "next/image";
import React from "react";

function HeroTitleImage() {
  return (
    <div className="space-y-7 text-center">
      <div className="flex flex-col items-center justify-center gap-2 sm:flex-row">
        <Image
          src="/asset/Next.js_Logo_2.webp"
          alt="nextjs logo"
          width={180}
          height={20}
        />
        <span>+</span>
        <Image
          src="/asset/supabase-logo-wordmark--light.svg"
          alt="nextjs logo"
          width={180}
          height={20}
        />
      </div>
      <div className="space-y-3 px-5">
        <p className="font-sans text-3xl">
          Welcome to Supabase Simple App with Auth
        </p>
        <p className="max-w-xl text-center text-gray-500">
          This is a simple starter template to get you up and running with
          Next.js and Supabase. Feel free to explore the code and customize it
          to your needs!
        </p>
      </div>
    </div>
  );
}

export default HeroTitleImage;
