import { readJSON, writeJSON, fileExists, createFile } from '../utils/data';

export const obtenerDocumentosServicio = async (idCliente, idServicio) => {
  if (!(await fileExists(`${idCliente}`))) {
    return console.log('El cliente no existe');
  }
  
  if (!(await fileExists(`${idCliente}/${idServicio}`))) {
    return console.log('El servicio no existe');
  }
  
  if (!(await fileExists(`${idCliente}/${idServicio}/documentos.json`))) {
    //Si el archivo no existe, se crea vacio.
    await createFile(`${idCliente}/${idServicio}/documentos.json`);
    await writeJSON(`${idCliente}/${idServicio}/documentos.json`, []);
  }

  const documentos = await readJSON(`${idCliente}/${idServicio}/documentos.json`);

  return documentos;
};

export const agregarDocumento = async (
  idCliente,
  idServicio,
  tipoDocumento,
  infoDocumento
) => {
  if (!(await fileExists(`${idCliente}`))) {
    return console.log('El cliente no existe');
  }
  
  if (!(await fileExists(`${idCliente}/${idServicio}`))) {
    return console.log('El servicio no existe');
  }
  
  if (!(await fileExists(`${idCliente}/${idServicio}/documentos.json`))) {
    //Si el archivo no existe, se crea vacio.
    await createFile(`${idCliente}/${idServicio}/documentos.json`);
    await writeJSON(`${idCliente}/${idServicio}/documentos.json`, []);
  }

  const documentos = await readJSON(`${idCliente}/${idServicio}/documentos.json`);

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

  writeJSON(`${idCliente}/${idServicio}/documentos.json`, documentos);
};

export const actualizarDocumento = async (idCliente, idServicio, idDocumento, infoDocumento) => {
  if (!(await fileExists(`${idCliente}`))) {
    return console.log('El cliente no existe');
  }
  
  if (!(await fileExists(`${idCliente}/${idServicio}`))) {
    return console.log('El servicio no existe');
  }
  
  if (!(await fileExists(`${idCliente}/${idServicio}/documentos.json`))) {
    //Si el archivo no existe, se crea vacio.
    await createFile(`${idCliente}/${idServicio}/documentos.json`);
    await writeJSON(`${idCliente}/${idServicio}/documentos.json`, []);
  }

  const documentos = await readJSON(`${idCliente}/${idServicio}/documentos.json`);

  if (!documentos[idDocumento]) {
    return console.log('El documento no existe');
  }
  
  const documentoActualizado = {
    ...documentos[idDocumento],
    ...infoDocumento,
  };

  documentos[idDocumento] = documentoActualizado;

  writeJSON(`${idCliente}/${idServicio}/documentos.json`, documentos);
};
