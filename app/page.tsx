import Link from 'next/link';

export default function Home() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center bg-[#F5F1E8] p-8 text-center text-gray-900">
      <h1 className="text-5xl font-bold text-[#2F6B4F]">Recipe App</h1>

      <p className="mt-6 max-w-xl text-lg">
        Discover new recipes, share your favorite meals, and build your personal
        recipe collection.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/login"
          className="rounded bg-[#2F6B4F] px-6 py-3 text-white"
        >
          Login
        </Link>

        <Link
          href="/register"
          className="rounded bg-[#E8A65A] px-6 py-3 text-gray-900"
        >
          Create account
        </Link>

        <Link
          href="/dashboard"
          className="rounded border border-[#2F6B4F] px-6 py-3"
        >
          Dashboard
        </Link>
      </div>
    </section>
  );
}
