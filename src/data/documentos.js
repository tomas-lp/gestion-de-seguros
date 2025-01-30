import { readJSON, writeJSON, fileExists, createFile, copyFileToPath, openFile } from '../utils/data';

export const obtenerDocumentosServicio = async (idCliente, idServicio) => {
  try {
    if (!(await fileExists(`${idCliente}`))) {
      return { error: 'El cliente no existe' };
    }

    if (!(await fileExists(`${idCliente}/${idServicio}/documentos.json`))) {
      //Si el archivo no existe, se crea vacio.
      await createFile(`${idCliente}/${idServicio}/documentos.json`);
      await writeJSON(`${idCliente}/${idServicio}/documentos.json`, []);
    }

    const documentos = await readJSON(
      `${idCliente}/${idServicio}/documentos.json`
    );
    return { documentos: documentos, error: null };
  } catch (error) {
    return { error: error };
  }
};

export const agregarDocumento = async (
  cliente,
  servicio,
  rutaDocumento,
  tipoDocumento,
  infoDocumento
) => {
  try {
    const idCliente = cliente.id;
    const idServicio = servicio.id;

    if (!(await fileExists(`${idCliente}`))) {
      return { error: 'El cliente no existe' };
    }

    if (!(await fileExists(`${idCliente}/${idServicio}/documentos.json`))) {
      //Si el archivo no existe, se crea vacio.
      await createFile(`${idCliente}/${idServicio}/documentos.json`);
      await writeJSON(`${idCliente}/${idServicio}/documentos.json`, []);
    }    
    const documentos = await readJSON(
      `${idCliente}/${idServicio}/documentos.json`
    );

    let nuevoid = 0;

    if (documentos.length > 0) {
      nuevoid = documentos.length;
    }

    const extensionNuevoArchivo = rutaDocumento.split('.')[rutaDocumento.split('.').length - 1];
    const nombreNuevoArchivo = `${cliente.apellido}-${servicio.tipo}-${tipoDocumento}.${extensionNuevoArchivo}`;
    const rutaNuevoArchivo = `${idCliente}/${idServicio}/${nuevoid}-${tipoDocumento}/${nombreNuevoArchivo}`;

    await copyFileToPath(rutaDocumento, rutaNuevoArchivo);

    const nuevoDocumento = {
      id: nuevoid,
      tipo: tipoDocumento,
      ruta: rutaNuevoArchivo,
      ...infoDocumento,
    };

    documentos.push(nuevoDocumento);

    await writeJSON(`${idCliente}/${idServicio}/documentos.json`, documentos);
    return { error: null };
  } catch (error) {
    return { error: error };
  }
};

export const actualizarDocumento = async (
  idCliente,
  idServicio,
  idDocumento,
  rutaDocumento,
  infoDocumento
) => {
  try {
    if (!(await fileExists(`${idCliente}`))) {
      return { error: 'El cliente no existe' };
    }

    if (!(await fileExists(`${idCliente}/${idServicio}/documentos.json`))) {
      //Si el archivo no existe, se crea vacio.
      await createFile(`${idCliente}/${idServicio}/documentos.json`);
      await writeJSON(`${idCliente}/${idServicio}/documentos.json`, []);
    }

    const documentos = await readJSON(
      `${idCliente}/${idServicio}/documentos.json`
    );

    if (!documentos[idDocumento]) {
      return { error: 'El documento no existe' };
    }

    await copyFileToPath(rutaDocumento, documentos[idDocumento].ruta);

    const documentoActualizado = {
      ...documentos[idDocumento],
      ...infoDocumento,
    };

    documentos[idDocumento] = documentoActualizado;

    await writeJSON(`${idCliente}/${idServicio}/documentos.json`, documentos);
    return { error: null };
  } catch (error) {
    return { error: error };
  }
};

export const abrirDocumento = async (idCliente, idServicio, idDocumento) => {
  const documentos = await readJSON(
    `${idCliente}/${idServicio}/documentos.json`
  );

  if (!documentos[idDocumento]) {
    return { error: 'El documento no existe' };
  }

  await openFile(documentos[idDocumento].ruta);
}