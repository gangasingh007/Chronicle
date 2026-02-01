import { syncUser } from "@/lib/auth/sync-user";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Sync user to DB on every full page load of the dashboard
  const user = await syncUser();

  if (!user) {
    // If sync fails or no user, force them back to sign-in
    redirect("/sign-in");
  }

  return (
    <div className="flex min-h-screen flex-col">
      {/* We will add a Navbar or Sidebar here in the next step */}
      <main className="flex-1 space-y-4 p-8 pt-6">
        {children}
      </main>
    </div>
  );
}