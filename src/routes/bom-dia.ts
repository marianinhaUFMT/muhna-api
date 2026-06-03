import { Router } from "express";

const router = Router();

router.get("/_bom-dia", (_, res) => {
    res.send({ msg: "Bom dia, MuNHA!" });
});

export default router;
