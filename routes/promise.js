const express = require("express");
const prisma = require("../helper/prisma");
const router = express.Router();

const authProtect = require("../middleware/auth");

router.post("/create", authProtect, async (req, res, next) => {
    try {
        const {title, promiser, fullName, gender, description, nextOfKin, phone, email, address, dueDate,status, priceRequest, categoryId} = req.body;
        const {sub} = req.user;

        const promise = await prisma.promise.create({
          data: {
            title,
            promiser: promiser,
            fullName,
            gender,
            description,
            nextOfKin,
            phone,
            email,
            address,
            dueDate: dueDate ? new Date(dueDate) : null,
            status,
            priceRequest: priceRequest ? parseFloat(priceRequest) : null,
            categoryId: Number(categoryId),
            userId: Number(sub),
          },
          include: { category: true },
        });
        return res.status(201).json({message: "Promise created successfully", promise});
    } catch (error) {
        next(error);
    }
})


router.put("/update/:id", authProtect, async (req, res, next) => {
    try {
        const {id} = req.params;
        const {title, fullName, gender, description, nextOfKin, phone, email, address, dueDate, categoryId} = req.body;
        const {sub} = req.user;

        const promise = await prisma.promise.update({
            where: { id: Number(id), userId: Number(sub) },
            data: {
                title,
                promiser: fullName,
                fullName,
                gender,
                description,
                nextOfKin,
                phone,
                email,
                address,
                dueDate: dueDate ? new Date(dueDate) : null,
                categoryId: Number(categoryId),
            },
            include: { category: true },
        });

        return res.status(200).json({message: "Promise updated successfully", promise});
    } catch (error) {
        next(error);
    }
});






router.get("/allpromises", authProtect, async (req, res, next) => {
    try {
        const promises = await prisma.promise.findMany({
            where: {
                userId: Number(req.user.sub)
            },
            include: { category: true },
        });
        return res.status(200).json(promises);
    } catch (error) {
        next(error);
    }
})

router.patch("/status/:id", authProtect, async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        const { status } = req.body;
        const allowedStatuses = ["pending", "kept", "broken"];

        if (!Number.isInteger(id) || id < 1) {
            return res.status(400).json({ message: "Invalid promise ID" });
        }
        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({ message: "Status must be pending, kept, or broken" });
        }

        const promise = await prisma.promise.update({
            where: {
                id,
                userId: Number(req.user.sub),
            },
            data: { status },
            include: { category: true },
        });

        return res.status(200).json({ message: "Promise status updated successfully", promise });
    } catch (error) {
        next(error);
    }
});

router.delete("/delete/:id", authProtect, async (req, res, next) => {
    try {
        const {id} = req.params;
        const {sub, isAdmin} = req.user;

       const promise = await prisma.promise.delete({
            where: {
                id: Number(id),
                userId: Number(sub)
            }
        });

        return res.status(200).json({message: "Promise deleted success"});
    } catch (error) {
        next(error);
    }
});

router.get("/single/:id", authProtect, async (req, res, next) => {
    try {
        const {id} = req.params;
        const {sub, isAdmin} = req.user;

        const promise = await prisma.promise.findUnique({
            where: {
                id: Number(id),
                userId: Number(sub)
            }
        });
        return res.status(200).json(promise);
    } catch (error) {
        next(error);
    }
});

module.exports = router;            