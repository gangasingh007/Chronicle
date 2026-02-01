import { Button } from "@/components/ui/button";
import { auth } from "@clerk/nextjs/server";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function Home() {
  const { userId } = await auth();

  if (userId) {
    redirect("/dashboard");
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center space-y-6 text-center p-4">
      <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
        Daily Routine Planner
      </h1>
      <p className="text-xl text-muted-foreground max-w-[600px]">
        Master your day with focused task management, habit tracking, and time blocking.
      </p>
      <div className="flex gap-4">
        <Link href="/sign-in">
          <Button size="lg">Get Started</Button>
        </Link>
        <Link href="/sign-up">
          <Button variant="outline" size="lg">Sign Up</Button>
        </Link>
      </div>
    </div>
  );
}