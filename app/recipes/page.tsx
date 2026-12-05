import type { Metadata } from 'next';
import { Suspense } from 'react';
import { connection } from 'next/server';
import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import CrudManager from '@/components/CrudManager';

export const metadata: Metadata = {
  title: 'Recipes',
  description: 'Manage your personal recipes.',
};

async function Content() {
  await connection();
  const session = await auth();

  if (!session?.user) redirect('/login');

  return (
    <CrudManager
      title="Recipes"
      endpoint="/api/recipes"
      fields={[
        { name: 'title', label: 'Recipe title' },
        { name: 'description', label: 'Description', multiline: true },
        { name: 'ingredients', label: 'Ingredients', multiline: true },
        { name: 'instructions', label: 'Instructions', multiline: true },
        { name: 'category', label: 'Category' },
      ]}
    />
  );
}

export default function Page() {
  return (
    <Suspense fallback={<p className="p-6">Loading...</p>}>
      <Content />
    </Suspense>
  );
}
