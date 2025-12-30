const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

// Make uploads folder public
app.use("/uploads", express.static("uploads"));

// Multer storage config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

// Form page
app.get("/", (req, res) => {
    res.render("form");
});

// Handle form + photo upload
app.post("/login", upload.single("photo"), (req, res) => {
    const { name, phone } = req.body;
    const photoPath = req.file.filename;

    res.render("home", {
        username: name,
        photo: photoPath
    });
});
app.get("/demo", (req, res) => {
  res.send("Demo Feature Working");
});


app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
