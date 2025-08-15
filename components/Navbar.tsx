import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="px-4 md:px-12 py-4 md:py-6 bg-white text-black border-b border-gray-200">
      <div className="flex justify-between items-center w-full">
        {/* Logo on the left */}
        <Link href="/" className="text-lg font-semibold">
          Rcrypt
        </Link>
        {/* Sign Up and Login buttons on the right */}
        <div className="flex gap-4">
          <Link href="/signup">
            <button className="bg-transparent border border-[#212529] text-[#212529] px-3 py-2 rounded-md cursor-pointer">
              Sign Up
            </button>
          </Link>
          <Link href="/login">
            <button className="bg-[#212529] text-white px-3 py-2 rounded-md cursor-pointer">
              Login
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
