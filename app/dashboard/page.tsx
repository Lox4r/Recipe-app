import type { Metadata } from 'next';
import { Suspense } from 'react';
import { auth } from '@/auth';
import { logout } from '@/lib/actions';
import { getDb } from '@/lib/mongodb';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import Link from 'next/link';
import PageHeading from '@/components/PageHeading';
import Panel from '@/components/Panel';
import type { ObjectId } from 'mongodb';

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Manage your personal recipe collection.',
  robots: {
    index: false,
    follow: false,
  },
};

async function DashboardContent() {
  await connection();
  const session = await auth();
  const email = session?.user?.email;

  if (!email) redirect('/login');

  const db = await getDb();

  const [recipeCount, categoryCount, recentRecipes] = await Promise.all([
    db.collection('recipes').countDocuments({
      authorEmail: email,
    }),
    db.collection('categories').countDocuments({
      authorEmail: email,
    }),
    db
      .collection('recipes')
      .find<{ _id: ObjectId; title: string; description: string }>({
        authorEmail: email,
      })
      .sort({ createdAt: -1 })
      .limit(3)
      .toArray(),
  ]);

  return (
    <section className="mx-auto max-w-5xl p-6 text-gray-900">
      <PageHeading title={`Welcome, ${session.user?.name ?? 'User'}`} />

      <p className="mt-2">Signed in as {email}</p>

      <div className="my-8 grid gap-4 sm:grid-cols-2">
        <Panel>
          <h2 className="text-lg font-semibold">Total Recipes</h2>
          <p className="my-3 text-4xl font-bold text-[#2F6B4F]">
            {recipeCount}
          </p>
          <Link href="/recipes" className="underline">
            Manage recipes
          </Link>
        </Panel>

        <Panel>
          <h2 className="text-lg font-semibold">Total Categories</h2>
          <p className="my-3 text-4xl font-bold text-[#2F6B4F]">
            {categoryCount}
          </p>
          <Link href="/categories" className="underline">
            Manage categories
          </Link>
        </Panel>
      </div>

      <h2 className="mb-4 text-2xl font-bold">Recent Recipes</h2>

      {recentRecipes.length === 0 ? (
        <p>You have not created any recipes yet.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recentRecipes.map((recipe) => (
            <div key={recipe._id.toString()}>
              <Panel>
                <h3 className="font-bold">{recipe.title}</h3>
                <p className="mt-2 break-words">{recipe.description}</p>
              </Panel>
            </div>
          ))}
        </div>
      )}

      <form action={logout} className="mt-8">
        <button className="rounded bg-[#24543D] px-6 py-3 text-white">
          Logout
        </button>
      </form>
    </section>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<p className="p-8">Loading dashboard...</p>}>
      <DashboardContent />
    </Suspense>
  );
}
