import NavbarProfile from "@/components/NavbarProfile";

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <NavbarProfile />
      {children}
    </>
  );
}
