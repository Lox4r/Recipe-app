import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { login } from '@/lib/actions';

export const metadata: Metadata = {
  title: 'Login',
  description: 'Sign in to your Recipe App account.',
};

async function LoginMessage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; registered?: string }>;
}) {
  const params = await searchParams;

  return (
    <div aria-live="polite">
      {params.error && (
        <p className="text-red-700">Invalid email or password.</p>
      )}
      {params.registered && (
        <p className="text-green-700">Account created. Please sign in.</p>
      )}
    </div>
  );
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; registered?: string }>;
}) {
  return (
    <section className="mx-auto max-w-md p-8 text-gray-900">
      <h1 className="mb-6 text-3xl font-bold">Login</h1>

      <Suspense fallback={null}>
        <LoginMessage searchParams={searchParams} />
      </Suspense>

      <form action={login} className="space-y-4">
        <label className="block">
          Email
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="block w-full rounded border p-3"
          />
        </label>

        <label className="block">
          Password
          <input
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="block w-full rounded border p-3"
          />
        </label>

        <button className="w-full rounded bg-[#2F6B4F] p-3 text-white">
          Sign in
        </button>
      </form>

      <p className="mt-4">
        No account?{' '}
        <Link className="underline" href="/register">
          Register
        </Link>
      </p>
    </section>
  );
}
