import { prismaClient } from "../database/prismaClient";

export async function getAll() {
    return await prismaClient.task.findMany({
        orderBy: { createdAt: "desc" },
        include: { location: true }
    });
}

export async function getById(id: string) {
    const task = await prismaClient.task.findUnique({
        where: { id },
        include: { location: true }
    });
    if (!task) throw new Error("Task not found");
    return task;
}

export async function create(
    title: string,
    description?: string,
    locationId?: string
) {
    return await prismaClient.task.create({
        data: { title, description, locationId },
        include: { location: true }
    });
}

export async function update(
    id: string,
    title?: string,
    description?: string,
    done?: boolean,
    locationId?: string
) {
    const task = await prismaClient.task.findUnique({ where: { id } });
    if (!task) throw new Error("Task not found");
    return await prismaClient.task.update({
        where: { id },
        data: { title, description, done, locationId },
        include: { location: true }
    });
}

export async function deleteById(id: string) {
    const task = await prismaClient.task.findUnique({ where: { id } });
    if (!task) throw new Error("Task not found");
    await prismaClient.task.delete({ where: { id } });
}
