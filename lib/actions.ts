"use server";

import { signIn, signOut } from "@/auth";
import { AuthError } from "next-auth";
import { getDb } from "@/lib/mongodb";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { z } from "zod";

export async function login(formData: FormData) {
  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: "/dashboard",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      redirect("/login?error=invalid");
    }
    throw error;
  }
}

export async function register(formData: FormData) {
  const schema = z.object({
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().email(),
    password: z.string().min(8).max(72),
  });

  const result = schema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!result.success) {
    redirect("/register?error=invalid");
  }

  const { name, email, password } = result.data;

  if (Buffer.byteLength(password, "utf8") > 72) {
    redirect("/register?error=invalid");
  }

  const db = await getDb();
  const users = db.collection("users");

  await users.createIndex({ email: 1 }, { unique: true });

  const passwordHash = await bcrypt.hash(password, 12);

  try {
    await users.insertOne({
      name,
      email: email.toLowerCase(),
      passwordHash,
      createdAt: new Date(),
    });
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      redirect("/register?error=exists");
    }
    throw error;
  }

  redirect("/login?registered=true");
}

export async function logout() {
  await signOut({ redirectTo: "/" });
}
