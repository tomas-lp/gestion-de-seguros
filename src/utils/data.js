import {
  readTextFile,
  writeTextFile,
  BaseDirectory,
  exists,
  mkdir
} from '@tauri-apps/plugin-fs';
import * as opener from '@tauri-apps/plugin-opener';
import * as path from '@tauri-apps/api/path';
import { create, copyFile } from '@tauri-apps/plugin-fs';
import { open } from '@tauri-apps/plugin-dialog';

export async function initAppDirectory() {
  const appDirExists = await exists('gestion-de-seguros', { baseDir: BaseDirectory.Document });
  if (!appDirExists) {
    await mkdir('gestion-de-seguros', { baseDir: BaseDirectory.Document });
  }
}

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

export async function fileExists(pathToFile) {
  return await exists(`gestion-de-seguros/${pathToFile}`, {
    baseDir: BaseDirectory.Document,
  });
}

export async function createFile(pathToCreate) {
  const pathArray = pathToCreate.split('/');
  let checkPath = '';
  let existsFlag = false;

  for (const [key, value] of pathArray.entries()) {
    checkPath += `/${value}`;

    existsFlag = await exists(`gestion-de-seguros${checkPath}`, {
      baseDir: BaseDirectory.Document,
    });

    if (!existsFlag) { //Si la parte de la ruta no existe, se crea.
      if(key === pathArray.length - 1 && value.includes('.')) { //Si es el ultimo elemento y contiene una extension, se crea un archivo.
        await create(`gestion-de-seguros${checkPath}`, {
          baseDir: BaseDirectory.Document,
        });
      } else { //Si no es el ultimo elemento, se crea una carpeta.
        await mkdir(`gestion-de-seguros${checkPath}`, {
          baseDir: BaseDirectory.Document,
        });
      }
    }
  }
}

export async function selectFileToCopy() {
  const file = await open({
    multiple: false,
    directory: false,
  });
  return file
}

export async function copyFileToPath(fromPath, toPath) {
  await createFile(toPath);

  await copyFile(fromPath, `gestion-de-seguros/${toPath}`, {toPathBaseDir: BaseDirectory.Document});
}