import path from 'path';
import express from 'express';
import multer from 'multer';

const app = express();
const PORT = 8000;

// Multer configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './uploads');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});
const upload = multer({ storage });

// Middlewares
app.use(express.json());
app.use(express.static(path.resolve('./public')));
app.use(express.urlencoded({ extended: false}));

app.get('/', (req, res) => {
    return res.send('Hello, World!')
});

app.post('/upload', upload.single('file'), (req, res) => {
    // Handle file upload logic here

    console.log(req.body); // Log the request body
    console.log('File uploaded:', req.file);

    return res.redirect("/");
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});