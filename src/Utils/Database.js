import { migration1 } from '@/Migrations/Migration_1';
import { migration2 } from '@/Migrations/Migration_2';

const dbTable = 'SpellingGameDB';
const dbVersion = 2;

// each migration runs once, when the browser's database moves past that version.
// to add one: write Migration_N.js, add it here as N, and set dbVersion to N.
const migrations = {
  1: migration1,
  2: migration2,
};

let db = null;
let previousVersion = null;

function getDatabase() {
  return new Promise((resolve, reject) => {
    if (db) {
      // return existing connection
      return resolve(db);
    }

    // open new connection
    const request = indexedDB.open(dbTable, dbVersion);

    request.onupgradeneeded = (event) => {
      // 0 for a brand new database, otherwise the version this browser was on
      previousVersion = event.oldVersion;
      db = event.target.result;

      // set up object stores (only runs if the DB doesn't exist or version changes)
      if (!db.objectStoreNames.contains('users')) {
        const userStore = db.createObjectStore('users', { keyPath: 'id', autoIncrement: true, });
        userStore.createIndex('nameIndex', 'name', { unique: false });
        userStore.createIndex('emailIndex', 'email', { unique: true });
      }

      if (!db.objectStoreNames.contains('words')) {
        const wordStore = db.createObjectStore('words', { keyPath: 'id', autoIncrement: true, });
        wordStore.createIndex('languageIndex', 'language', { unique: false });
        wordStore.createIndex('levelIndex', 'level', { unique: false });
        wordStore.createIndex('levelAndLanguageIndex', ['level', 'language'], { unique: false });
      }

      if (!db.objectStoreNames.contains('progress')) {
        const progressStore = db.createObjectStore('progress', { keyPath: 'id', autoIncrement: true, });
        progressStore.createIndex('userIdIndex', 'userId', { unique: false });
        progressStore.createIndex('wordIdIndex', 'wordId', { unique: false });
        progressStore.createIndex('userAndWordIndex', ['userId', 'wordId'], { unique: false });
      }
    };

    request.onsuccess = (event) => {
      db = event.target.result;

      // run every migration this browser hasn't had yet, oldest first
      if (null !== previousVersion) {
        for (let version = previousVersion + 1; version <= db.version; version++) {
          migrations[version]?.(db);
        }
      }

      previousVersion = null;
      resolve(db); // return the database connection
    };

    request.onerror = (event) => {
      console.error('Database error:', event.target.errorCode);
      reject(event.target.errorCode);
    };
  });
}

// deletes the whole database (users, words, progress).
// the next getDatabase() call recreates it and runs every migration again.
function deleteDatabase() {
  return new Promise((resolve, reject) => {
    if (db) {
      // our own open connection would block the delete
      db.close();
      db = null;
    }

    const request = indexedDB.deleteDatabase(dbTable);
    request.onsuccess = () => resolve();
    request.onerror = (event) => {
      console.error('Database delete error:', event.target.error);
      reject(event.target.error);
    };
    request.onblocked = () => {
      reject(new Error('The database is open in another tab. Close other Spell It tabs and try again.'));
    };
  });
}

export { getDatabase, deleteDatabase };
