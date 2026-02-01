import { currentUser } from "@clerk/nextjs/server";

export default async function DashboardPage() {
  const user = await currentUser();

  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-bold tracking-tight">
        Welcome back, {user?.firstName}
      </h2>
      <p className="text-muted-foreground">
        Your daily overview will appear here.
      </p>
    </div>
  );
}