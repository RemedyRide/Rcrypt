import Image from "next/image";
import Link from "next/link";
import React from "react";

const Hero = () => {
  return (
    <div className="min-h-[70vh] md:min-h-h-[60vh] lg:min-h-[90vh] flex flex-col md:flex-row justify-center items-center bg-white px-4 md:px-12 text-black">
      <div className="max-w-2xl">
        <h1 className="text-5xl pt-6 md:pt-0 md:text-7xl leading-tight font-semibold">
          Secure Storage For Everyone
        </h1>
        <p className="text-[#495057]">
          Your privacy matters. Rcrypt delivers end-to-end encrypted storage to
          keep your files safe, private, and always in your control.
        </p>

        <Link href="#plans">
          <button className="mt-8 bg-[#212529] text-white px-3 py-2 rounded-md cursor-pointer">
            Get Started Now
          </button>
        </Link>
      </div>
      <div>
        <Image src="/herooo.png" alt="img" width={500} height={500} />
      </div>
    </div>
  );
};

export default Hero;
