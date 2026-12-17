const express = require("express");
const router = express.Router();
const prisma = require("../helper/prisma");
const authProtect = require("../middleware/auth");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const avatarDirectory = path.join(__dirname, "../public/avatar");
fs.mkdirSync(avatarDirectory, { recursive: true });

//Multer storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, avatarDirectory);
  },
  filename: function (req, file, cb) {
    // Use a unique filename for the uploaded file
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname); // Get file extension
    cb(null, file.fieldname + "-" + uniqueSuffix + ext); // Appendextension;
  },
});
const upload = multer({ storage: storage });

router.post(
  "/upload",
  [authProtect],
  upload.single("image"), // Specify the field name for the uploaded file and it should be same as key in postman
  async (req, res, next) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "Please choose an image to upload" });
      }

      const { filename } = req.file;
      const userId = Number(req.user.sub);
      const profile = await prisma.profile.upsert({
        where: {
          userId,
        },
        update: {
          avatar: `public/avatar/${filename}`,
        },
        create: {
          userId,
          avatar: `public/avatar/${filename}`,
        },
      });
      const profileImageUrl = `${req.protocol}://${req.get("host")}/public/avatar/${encodeURIComponent(filename)}`;
      return res.json({ message: "File uploaded successfully", profileImageUrl, profile });
    } catch (error) {
      next(error);
    }
  },
);





router.put("/update", authProtect, async (req, res, next) => {
    try {
        const { fullName, phoneNumber, bio } = req.body;
        const userId = Number(req.user.sub);

        if (typeof fullName !== "string" || !fullName.trim()) {
            return res.status(400).json({ message: "Full name is required" });
        }
        if (typeof phoneNumber !== "string" || typeof bio !== "string") {
            return res.status(400).json({ message: "Phone number and bio must be strings" });
        }
        if (fullName.trim().length > 100 || phoneNumber.trim().length > 30 || bio.trim().length > 500) {
            return res.status(400).json({ message: "Profile details exceed the allowed length" });
        }

        const profile = await prisma.profile.upsert({
            where: {
                userId,
            },
            update: {
                fullName: fullName.trim(),
                phoneNumber: phoneNumber.trim() || null,
                bio: bio.trim() || null,
            },
            create: {
                userId,
                fullName: fullName.trim(),
                phoneNumber: phoneNumber.trim() || null,
                bio: bio.trim() || null,
            }
        });

        return res.status(200).json({ message: "Profile updated successfully", profile });
    } catch (error) {
        next(error);
    }
});

router.get("/single", authProtect, async (req, res, next) => {
    try {
        const {sub, isAdmin} = req.user;

        const profile = await prisma.profile.findFirst({
            where: {
                userId: Number(sub)
            }
        });


        const profileImageUrl = profile?.avatar
            ? `${req.protocol}://${req.get("host")}/${profile.avatar.replace(/\\/g, "/").replace(/^\/+/, "")}`
            : null;

        return res.status(200).json({message: "Profile fetched successfully", profile: { ...profile, profileImageUrl }});
    } catch (error) {
        next(error);
    }
});

module.exports = router;