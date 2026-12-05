import type { Metadata } from 'next';
import { Suspense } from 'react';
import { connection } from 'next/server';
import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import CrudManager from '@/components/CrudManager';

export const metadata: Metadata = {
  title: 'Categories',
  description: 'Manage your personal categories.',
};

async function Content() {
  await connection();
  const session = await auth();

  if (!session?.user) redirect('/login');

  return (
    <CrudManager
      title="Categories"
      endpoint="/api/categories"
      fields={[
        { name: 'name', label: 'Category name' },
        {
          name: 'description',
          label: 'Description',
          multiline: true,
          required: false,
        },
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
