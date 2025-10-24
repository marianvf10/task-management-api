export const fileFilter = (
  req: Express.Request,
  file: Express.Multer.File,
  callback: Function
) => {
  if (!file) return callback(new Error('File is empty'), false);

  const fileExtension = file.mimetype.split('/')[1];
  const validExtension = ['jpg', 'jpeg', 'png', 'gif'];

  if (validExtension.includes(fileExtension)) {
    return callback(null, true);
  }

  // Lanza un error con un mensaje personalizado
  callback(
    new Error('Invalid file type. Only JPG, JPEG, PNG and GIF are allowed'),
    false
  );
};