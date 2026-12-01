import type { Metadata } from "next";
import { AuthForm } from "@/components/order/AuthForm";
import { redirectIfSignedIn } from "@/lib/auth-pages.server";

export const metadata: Metadata = { title: "Log in · Karrigo", robots: { index: false } };

export default async function Page() {
  await redirectIfSignedIn("customer");
  return <AuthForm mode="login" />;
}
