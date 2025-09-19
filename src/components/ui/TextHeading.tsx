import Image from "next/image";
import React from "react";

function TextHeading(props: { title: string }) {
  return (
    <div className="flex flex-col items-center justify-center space-y-3">
      <div className="flex items-center justify-center gap-2">
        <Image
          src="/asset/Next.js_Logo_2.webp"
          alt="nextjs logo"
          width={100}
          height={20}
        />
        +
        <Image
          src="/asset/supabase-logo-wordmark--light.svg"
          alt="nextjs logo"
          width={100}
          height={20}
        />
      </div>
      <p className="font-sans text-2xl">{props.title}</p>
    </div>
  );
}

export default TextHeading;
