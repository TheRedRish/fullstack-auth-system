import { Router } from "express";

const router = Router();

router.post("/api/auth/login", (req, res) => {
    console.log(req.body);
    res.status(200).send({ data: req.body });
});

export default router;