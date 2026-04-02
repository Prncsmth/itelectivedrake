import Link from "next/link";

export  function Header() {
  return (
    <header className="bg-[#0a0f2c] text-white px-6 py-4 border-b border-purple-900">
      <div className="max-w-6xl mx-auto flex justify-between items-center">

        {/* LOGO */}
        <h1 className="text-lg font-bold text-purple-400">
          Smith Degamo
        </h1>

        {/* NAV */}
        <nav className="flex gap-6 text-sm">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/projects">Projects</Link>
        </nav>

      </div>
    </header>
  );
}