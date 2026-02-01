import { currentUser } from "@clerk/nextjs/server";
import prisma from "../prisma";

export async function syncUser() {
  // 1. Get the authenticated user from Clerk
  const user = await currentUser();
    
  if (!user) {
    return null;
  }

  // 2. Check if user exists in our local database
  const existingUser = await prisma.user.findUnique({
    where: { id: user.id },
  });

  // 3. If user exists, return them
  if (existingUser) {
    return existingUser;
  }

  // 4. If not, create them using Clerk data
  const newUser = await prisma.user.create({
    data: {
      id: user.id, // Using Clerk ID as our Primary Key
      email: user.emailAddresses[0]?.emailAddress || "",
      firstName: user.firstName,
      lastName: user.lastName,
      imageUrl: user.imageUrl,
    },
  });

  return newUser;
}