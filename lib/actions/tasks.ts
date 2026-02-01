"use server";

import { auth } from "@clerk/nextjs/server";
import { createTaskSchema, updateTaskSchema, CreateTaskInput, UpdateTaskInput } from "@/lib/validations/task";
import { revalidatePath } from "next/cache";
import prisma from "../prisma";

// 1. Create Task
export async function createTask(data: CreateTaskInput) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  // Validate input
  const validation = createTaskSchema.safeParse(data);
  if (!validation.success) {
    return { error: "Invalid input data" };
  }

  try {
    const task = await prisma.task.create({
      data: {
        ...validation.data,
        userId, // Clerk ID
      },
    });

    // Refresh the dashboard data
    revalidatePath("/dashboard");
    return { success: true, data: task };
  } catch (error) {
    return { error: "Failed to create task" };
  }
}

// 2. Get Tasks
export async function getTasks() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  try {
    const tasks = await prisma.task.findMany({
      where: { userId },
      orderBy: [
        { status: "asc" }, // TODO first
        { priority: "desc" }, // Urgent first
        { createdAt: "desc" }, // Newest first
      ],
    });
    return { success: true, data: tasks };
  } catch (error) {
    return { error: "Failed to fetch tasks" };
  }
}

// 3. Update Task (Status, Title, etc.)
export async function updateTask(data: UpdateTaskInput) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const validation = updateTaskSchema.safeParse(data);
  if (!validation.success) {
    return { error: "Invalid input data" };
  }

  const { id, ...updates } = validation.data;

  try {
    // Ensure the task belongs to the user before updating
    const task = await prisma.task.update({
      where: {
        id,
        userId, // Security check: ensures user owns the task
      },
      data: updates,
    });

    revalidatePath("/dashboard");
    return { success: true, data: task };
  } catch (error) {
    return { error: "Failed to update task" };
  }
}

// 4. Delete Task
export async function deleteTask(id: string) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  try {
    await prisma.task.delete({
      where: {
        id,
        userId, // Security check
      },
    });

    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    return { error: "Failed to delete task" };
  }
}