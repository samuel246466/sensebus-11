// import express from "express";
// import multer from "multer";
// import transcreverAudio from "../services/ia/transcreverAudio.js";

// const router = express.Router();
// const upload = multer({ dest: "uploads/" });

// router.post("/transcrever", upload.single("audio"), async (req, res) => {
//   try {
//     const texto = await transcreverAudio(req.file.path);

//     res.json({ texto });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ erro: "Erro ao transcrever" });
//   }
// });

// export default router;

import express from "express";
import multer from "multer";
import path from "path";
import transcreverAudio from "../services/ia/transcreverAudio.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + ext);
  },
});

const upload = multer({ storage });

router.post("/transcrever", upload.single("audio"), async (req, res) => {
  try {
    console.log(" Arquivo recebido:", req.file);

    const texto = await transcreverAudio(req.file.path);

    res.json({ texto });

  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: "Erro ao transcrever" });
  }
});

export default router;