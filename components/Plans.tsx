import Image from "next/image";
import Link from "next/link";
import React from "react";

const Plans = () => {
  return (
    <div
      id="plans"
      className="px-4 md:px-12 py-10 flex justify-center items-center"
    >
      <div className="flex flex-col items-center text-center max-w-sm">
        <Image
          src="/store2.jpg"
          alt="Secure Storage"
          width={1000}
          height={1000}
          className="w-full h-72 object-cover object-center rounded-lg shadow-md"
        />
        <div className="mt-4">
          <h2 className="font-semibold text-xl text-purple-600">
            Secure Storage Plan
          </h2>
          <p className="mt-2 text-gray-600">
            Store your files safely in our encrypted cloud storage. Access them
            anytime, anywhere, with full privacy protection.
          </p>
          <Link
            href="/signup"
            className="mt-6 inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium px-6 py-3 rounded-lg shadow hover:from-purple-600 hover:to-pink-600 transition"
          >
            Start Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Plans;
