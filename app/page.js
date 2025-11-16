// app/page.js
import { redirect } from "next/navigation";

export default function Home() {
  // Auto redirect to login page
  redirect("/auth/login");

  return null;
}
