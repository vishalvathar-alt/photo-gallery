import fs from "fs";
import path from "path";

const dataDir = path.join(process.cwd(), "data");
const dataFile = path.join(dataDir, "db.json");

const initDb = () => {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(dataFile)) fs.writeFileSync(dataFile, JSON.stringify([]));
};

export const getPhotos = () => {
  initDb();
  return JSON.parse(fs.readFileSync(dataFile, "utf-8"));
};

export const addPhoto = (photoData) => {
  initDb();
  const photos = getPhotos();
  const newPhoto = { id: Date.now().toString(), ...photoData, uploadDate: new Date().toISOString() };
  photos.unshift(newPhoto);
  fs.writeFileSync(dataFile, JSON.stringify(photos, null, 2));
  return newPhoto;
};