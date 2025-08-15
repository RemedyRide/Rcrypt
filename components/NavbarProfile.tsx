import Link from "next/link";

const NavbarProfile = () => (
  <nav className="px-4 md:px-12 py-4 md:py-6 bg-white text-black border-b border-gray-200">
    <div className="flex justify-start items-center w-full">
      <Link href="" className="text-lg font-semibold">
        Rcrypt
      </Link>
    </div>
  </nav>
);

export default NavbarProfile;
