const fs = require('fs');
const path = require('path');
const multer = require('multer');
const { AppError } = require('../utils/apiResponse');

const ensureDir = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
};

const createDiskStorage = (subfolder) =>
  multer.diskStorage({
    destination: (req, file, cb) => {
      const targetDir = path.join(__dirname, '..', '..', 'uploads', subfolder);
      ensureDir(targetDir);
      cb(null, targetDir);
    },
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      const safeBase = path
        .basename(file.originalname, ext)
        .replace(/[^a-zA-Z0-9_-]/g, '_')
        .slice(0, 40);
      const userId = req.user ? req.user._id.toString() : 'anon';
      cb(null, `${userId}-${Date.now()}-${safeBase}${ext}`);
    }
  });

const pdfFileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (file.mimetype === 'application/pdf' && ext === '.pdf') {
    return cb(null, true);
  }
  return cb(new AppError('Only PDF files (.pdf) are allowed for resumes.', 400));
};

const imageFileFilter = (req, file, cb) => {
  const allowedMimes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  const allowedExts = ['.jpg', '.jpeg', '.png', '.webp'];
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowedMimes.includes(file.mimetype) && allowedExts.includes(ext)) {
    return cb(null, true);
  }
  return cb(new AppError('Only JPG, JPEG, PNG, or WEBP images are allowed.', 400));
};

const uploadResume = multer({
  storage: createDiskStorage('resumes'),
  fileFilter: pdfFileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5 MB
});

const uploadAvatar = multer({
  storage: createDiskStorage('avatars'),
  fileFilter: imageFileFilter,
  limits: { fileSize: 2 * 1024 * 1024 } // 2 MB
});

const uploadLogo = multer({
  storage: createDiskStorage('logos'),
  fileFilter: imageFileFilter,
  limits: { fileSize: 2 * 1024 * 1024 } // 2 MB
});

module.exports = { uploadResume, uploadAvatar, uploadLogo };
