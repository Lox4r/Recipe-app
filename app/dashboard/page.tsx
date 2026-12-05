import type { Metadata } from "next";
import { Suspense } from "react";
import { auth } from "@/auth";
import { logout } from "@/lib/actions";
import { redirect } from "next/navigation";
import { connection } from "next/server";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Manage your Recipe App account.",
  robots: {
    index: false,
    follow: false,
  },
};

async function DashboardContent() {
  await connection();
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <section className="mx-auto max-w-3xl p-8 text-gray-900">
      <h1 className="text-3xl font-bold">
        Welcome, {session.user.name}
      </h1>

      <p className="mt-4">
        Signed in as {session.user.email}
      </p>

      <p className="mt-4">
        Your personal recipe dashboard.
      </p>

      <form action={logout} className="mt-6">
        <button className="rounded bg-[#2F6B4F] px-6 py-3 text-white">
          Logout
        </button>
      </form>
    </section>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<p className="p-8">Loading...</p>}>
      <DashboardContent />
    </Suspense>
  );
}

