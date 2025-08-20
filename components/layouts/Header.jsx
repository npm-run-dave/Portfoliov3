import Image from "next/image";

export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-transparent">
      <nav className="container mx-auto flex justify-between items-center py-4 px-6 text-white">
        <Image
          src="/images/Logo.png"
          alt="MyApp Logo"
          width={120}
          height={40}
          className="h-[120px] w-[120px]"
        />
       
      </nav>
    </header>
  );
}
