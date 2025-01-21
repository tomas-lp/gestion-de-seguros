import {
  readTextFile,
  writeTextFile,
  BaseDirectory,
  exists,
} from '@tauri-apps/plugin-fs';
import * as opener from '@tauri-apps/plugin-opener';
import * as path from '@tauri-apps/api/path';

export async function readJSON(fileName) {
  try {
    const content = await readTextFile(`gestion-de-seguros/${fileName}`, {
      baseDir: BaseDirectory.Document,
    });
    const json = await JSON.parse(content);
    return json;
  } catch (error) {
    console.error('Error reading file:', error);
    throw error;
  }
}

export async function writeJSON(fileName, data) {
  try {
    const content = JSON.stringify(data);
    await writeTextFile(`gestion-de-seguros/${fileName}`, content, {
      baseDir: BaseDirectory.Document,
    });
  } catch (error) {
    console.error('Error writing file:', error);
    throw error;
  }
}

export async function openFile(fileName) {
  try {
    const baseDir = await path.documentDir();
    const pathToFile = await path.join(baseDir, 'gestion-de-seguros', fileName);
    await opener.revealItemInDir(pathToFile);
    // await opener.openPath(pathToFile);
  } catch (error) {
    console.error('Error opening file:', error);
    throw error;
  }
}

export async function fileExists(fileName) {
  return await exists(`gestion-de-seguros/${fileName}`, {
    baseDir: BaseDirectory.Document,
  });
}
