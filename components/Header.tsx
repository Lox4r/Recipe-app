import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-[#2F6B4F] p-4 text-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4"
      >
        <Link href="/" className="text-xl font-bold">
          Recipe App
        </Link>

        <div className="flex flex-wrap gap-4">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <Link href="/recipes" className="hover:underline">
            Recipes
          </Link>
          <Link href="/categories" className="hover:underline">
            Categories
          </Link>
          <Link href="/dashboard" className="hover:underline">
            Dashboard
          </Link>
        </div>
      </nav>
    </header>
  );
}
