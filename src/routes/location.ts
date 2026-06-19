import { Router } from "express";
import { STATUS_CODE } from "../middlewares/error-handler";
import { auth } from "../middlewares/auth";
import * as location from "../controllers/location.controller";

const router = Router();

router.get("/", auth, async (req, res) => {
    try {
        const locations = await location.getAll();
        res.status(STATUS_CODE.OK).json(locations);
    } catch (error) {
        res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({
            message: "Erro ao buscar localizações"
        });
    }
});

router.get("/:id", auth, async (req, res) => {
    try {
        const loc = await location.getById(req.params.id);
        res.status(STATUS_CODE.OK).json(loc);
    } catch (error) {
        res.status(STATUS_CODE.NOT_FOUND).json({
            message: "Localização não encontrada"
        });
    }
});

router.post("/", auth, async (req, res) => {
    try {
        const { name } = req.body;
        if (!name)
            return res
                .status(STATUS_CODE.BAD_REQUEST)
                .json({ message: "name é obrigatório" });
        const newLocation = await location.create(name);
        res.status(STATUS_CODE.CREATED).json(newLocation);
    } catch (error) {
        res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({
            message: "Erro ao criar localização"
        });
    }
});

router.put("/:id", auth, async (req, res) => {
    try {
        const { name } = req.body;
        const updated = await location.update(req.params.id, name);
        res.status(STATUS_CODE.OK).json(updated);
    } catch (error) {
        res.status(STATUS_CODE.NOT_FOUND).json({
            message: "Localização não encontrada"
        });
    }
});

router.delete("/:id", auth, async (req, res) => {
    try {
        await location.deleteById(req.params.id);
        res.status(STATUS_CODE.OK).json({
            message: "Localização deletada com sucesso"
        });
    } catch (error) {
        res.status(STATUS_CODE.NOT_FOUND).json({
            message: "Localização não encontrada"
        });
    }
});

export default router;
