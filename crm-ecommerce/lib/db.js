import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data', 'db.json');

function readDB() {
  const raw = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(raw);
}

function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

export function getCollection(name) {
  const db = readDB();
  return db[name] ?? [];
}

export function setCollection(name, items) {
  const db = readDB();
  db[name] = items;
  writeDB(db);
}

export function findById(collection, id) {
  return getCollection(collection).find((item) => item.id === id) ?? null;
}

export function insertOne(collection, doc) {
  const db = readDB();
  if (!db[collection]) db[collection] = [];
  db[collection].push(doc);
  writeDB(db);
  return doc;
}

export function updateOne(collection, id, updates) {
  const db = readDB();
  const index = (db[collection] ?? []).findIndex((item) => item.id === id);
  if (index === -1) return null;
  db[collection][index] = { ...db[collection][index], ...updates };
  writeDB(db);
  return db[collection][index];
}

export function deleteOne(collection, id) {
  const db = readDB();
  const prev = db[collection] ?? [];
  db[collection] = prev.filter((item) => item.id !== id);
  writeDB(db);
}
