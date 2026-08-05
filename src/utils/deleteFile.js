import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Delete a file from the uploads directory using its URL or relative path.
 * Supports http(s)://domain/uploads/filename.jpg, /uploads/filename.jpg, or filename.jpg
 * @param {string} fileUrl
 */
export const deleteUploadedFile = (fileUrl) => {
  if (!fileUrl || typeof fileUrl !== 'string') return;

  try {
    let filename = fileUrl;

    if (fileUrl.includes('/uploads/')) {
      filename = fileUrl.split('/uploads/').pop();
    } else if (fileUrl.includes('\\uploads\\')) {
      filename = fileUrl.split('\\uploads\\').pop();
    } else {
      filename = path.basename(fileUrl);
    }

    // Remove query params or hashes
    filename = filename.split('?')[0].split('#')[0].trim();

    if (!filename) return;

    const filePath = path.join(__dirname, '../../uploads', filename);

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      console.log(`[File Cleaner] Successfully deleted upload file: ${filename}`);
    } else {
      console.log(`[File Cleaner] File not found on disk (already deleted or external): ${filePath}`);
    }
  } catch (error) {
    console.error(`[File Cleaner] Failed to delete file (${fileUrl}):`, error.message);
  }
};
