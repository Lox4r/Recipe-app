import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { register } from '@/lib/actions';

export const metadata: Metadata = {
  title: 'Register',
  description: 'Create an account to join the Recipe App.',
};

async function RegisterMessage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;

  return (
    <div aria-live="polite" className="text-red-700">
      {params.error === 'exists' && <p>Email already registered.</p>}
      {params.error === 'invalid' && <p>Please check your information.</p>}
    </div>
  );
}

export default function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  return (
    <section className="mx-auto max-w-md p-8 text-gray-900">
      <h1 className="mb-6 text-3xl font-bold">Create account</h1>

      <Suspense fallback={null}>
        <RegisterMessage searchParams={searchParams} />
      </Suspense>

      <form action={register} className="space-y-4">
        <label className="block">
          Name
          <input
            name="name"
            required
            minLength={2}
            autoComplete="name"
            className="block w-full rounded border p-3"
          />
        </label>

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
            minLength={8}
            maxLength={72}
            autoComplete="new-password"
            className="block w-full rounded border p-3"
          />
        </label>

        <button className="w-full rounded bg-[#2F6B4F] p-3 text-white">
          Register
        </button>
      </form>

      <p className="mt-4">
        Already registered?{' '}
        <Link className="underline" href="/login">
          Login
        </Link>
      </p>
    </section>
  );
}
