import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return <p className="text-center mt-10">Access Denied. Please login.</p>;
  }

  return (
    <div className="h-screen flex items-center justify-center">
      <h1 className="text-3xl font-bold">Welcome, {session.user.name}! 🎉</h1>
    </div>
  );
}
