import { prismaClient } from "../database/prismaClient";

export async function getAll() {
    return await prismaClient.location.findMany({
        orderBy: { name: "asc" },
        include: { tasks: true }
    });
}

export async function getById(id: string) {
    const location = await prismaClient.location.findUnique({
        where: { id },
        include: { tasks: true }
    });
    if (!location) throw new Error("Location not found");
    return location;
}

export async function create(name: string) {
    return await prismaClient.location.create({
        data: { name }
    });
}

export async function update(id: string, name: string) {
    const location = await prismaClient.location.findUnique({ where: { id } });
    if (!location) throw new Error("Location not found");
    return await prismaClient.location.update({
        where: { id },
        data: { name }
    });
}

export async function deleteById(id: string) {
    const location = await prismaClient.location.findUnique({ where: { id } });
    if (!location) throw new Error("Location not found");
    await prismaClient.location.delete({ where: { id } });
}
