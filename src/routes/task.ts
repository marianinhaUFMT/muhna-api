import { Router } from "express";
import { STATUS_CODE } from "../middlewares/error-handler";
import { auth } from "../middlewares/auth";
import * as task from "../controllers/task.controller";

const router = Router();

router.get("/", auth, async (req, res) => {
    try {
        const tasks = await task.getAll();
        res.status(STATUS_CODE.OK).json(tasks);
    } catch (error) {
        console.log(error);
        res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({
            message: "Erro ao buscar tasks"
        });
    }
});

router.get("/:id", auth, async (req, res) => {
    try {
        const tasks = await task.getById(req.params.id);
        res.status(STATUS_CODE.OK).json(tasks);
    } catch (error) {
        res.status(STATUS_CODE.NOT_FOUND).json({
            message: "Task não encontrada"
        });
    }
});

router.post("/", auth, async (req, res) => {
    try {
        const { title, description, locationId } = req.body; // adiciona locationId aqui
        if (!title)
            return res
                .status(STATUS_CODE.BAD_REQUEST)
                .json({ message: "title é obrigatório" });
        const newTask = await task.create(title, description, locationId); // passa aqui também
        res.status(STATUS_CODE.CREATED).json(newTask);
    } catch (error) {
        console.log(error);
        res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({
            message: "Erro ao criar task"
        });
    }
});

router.put("/:id", auth, async (req, res) => {
    try {
        const { title, description, done, locationId } = req.body; // adiciona locationId
        const updated = await task.update(
            req.params.id,
            title,
            description,
            done,
            locationId
        ); // passa aqui
        res.status(STATUS_CODE.OK).json(updated);
    } catch (error) {
        res.status(STATUS_CODE.NOT_FOUND).json({
            message: "Task não encontrada"
        });
    }
});

router.delete("/:id", auth, async (req, res) => {
    try {
        await task.deleteById(req.params.id);
        res.status(STATUS_CODE.OK).json({
            message: "Task deletada com sucesso"
        });
    } catch (error) {
        res.status(STATUS_CODE.NOT_FOUND).json({
            message: "Task não encontrada"
        });
    }
});

export default router;
