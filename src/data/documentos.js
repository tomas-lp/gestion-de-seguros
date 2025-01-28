import { readJSON, writeJSON, fileExists, createFile } from '../utils/data';

export const obtenerDocumentosServicio = async (idCliente, idServicio) => {
  try {
    if (!(await fileExists(`${idCliente}`))) {
      return console.log('El cliente no existe');
    }

    if (!(await fileExists(`${idCliente}/${idServicio}`))) {
      return { error: 'El servicio no existe' };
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
  idCliente,
  idServicio,
  tipoDocumento,
  infoDocumento
) => {
  try {
    if (!(await fileExists(`${idCliente}`))) {
      return console.log('El cliente no existe');
    }

    if (!(await fileExists(`${idCliente}/${idServicio}`))) {
      return { error: 'El servicio no existe' };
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

    const nuevoDocumento = {
      id: nuevoid,
      tipo: tipoDocumento,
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
  infoDocumento
) => {
  try {
    if (!(await fileExists(`${idCliente}`))) {
      return console.log('El cliente no existe');
    }

    if (!(await fileExists(`${idCliente}/${idServicio}`))) {
      return { error: 'El servicio no existe' };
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
