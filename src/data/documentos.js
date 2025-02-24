import {
  readJSON,
  writeJSON,
  fileExists,
  createFile,
  copyFileToPath,
  openFile,
} from '../utils/data';

export const obtenerDocumentosServicio = async (idCliente, idServicio) => {
  try {
    if (!(await fileExists(`clientes/${idCliente}`))) {
      return { error: 'El cliente no existe' };
    }

    if (!(await fileExists(`clientes/${idCliente}/servicios/${idServicio}/documentos/documentos.json`))) {
      //Si el archivo no existe, se crea vacio.
      await createFile(`clientes/${idCliente}/servicios/${idServicio}/documentos/documentos.json`);
      await writeJSON(`clientes/${idCliente}/servicios/${idServicio}/documentos/documentos.json`, []);
    }

    const documentos = await readJSON(
      `clientes/${idCliente}/servicios/${idServicio}/documentos/documentos.json`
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

    if (!(await fileExists(`clientes/${idCliente}`))) {
      return { error: 'El cliente no existe' };
    }

    if (!(await fileExists(`clientes/${idCliente}/servicios/${idServicio}/documentos/documentos.json`))) {
      //Si el archivo no existe, se crea vacio.
      await createFile(`clientes/${idCliente}/servicios/${idServicio}/documentos/documentos.json`);
      await writeJSON(`clientes/${idCliente}/servicios/${idServicio}/documentos/documentos.json`, []);
    }
    const documentos = await readJSON(
      `clientes/${idCliente}/servicios/${idServicio}/documentos/documentos.json`
    );

    let nuevoid = 0;

    if (documentos.length > 0) {
      nuevoid = documentos[documentos.length - 1].id + 1; //Si ya existen documentos, el nuevo tendra la id siguiente al ultimo.
    }

    const extensionNuevoArchivo =
      rutaDocumento.split('.')[rutaDocumento.split('.').length - 1];
    const nombreNuevoArchivo = `${cliente.apellido}-${servicio.tipo}-${tipoDocumento}.${extensionNuevoArchivo}`;
    const rutaNuevoArchivo = `clientes/${idCliente}/servicios/${idServicio}/documentos/${nuevoid}-${tipoDocumento}/${nombreNuevoArchivo}`;

    await copyFileToPath(rutaDocumento, rutaNuevoArchivo);

    const nuevoDocumento = {
      id: nuevoid,
      tipo: tipoDocumento,
      ruta: rutaNuevoArchivo,
      ...infoDocumento,
    };

    documentos.push(nuevoDocumento);

    await writeJSON(`clientes/${idCliente}/servicios/${idServicio}/documentos/documentos.json`, documentos);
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
    if (!(await fileExists(`clientes/${idCliente}`))) {
      return { error: 'El cliente no existe' };
    }

    if (!(await fileExists(`clientes/${idCliente}/servicios/${idServicio}/documentos/documentos.json`))) {
      //Si el archivo no existe, se crea vacio.
      await createFile(`clientes/${idCliente}/servicios/${idServicio}/documentos/documentos.json`);
      await writeJSON(`clientes/${idCliente}/servicios/${idServicio}/documentos/documentos.json`, []);
    }

    const documentos = await readJSON(
      `clientes/${idCliente}/servicios/${idServicio}/documentos/documentos.json`
    );

    const actualizar = documentos.find((documento, i) => {
      if (documento.id === idDocumento) {
        const documentoActualizado = {
          ...documentos[i],
          ...infoDocumento,
        };

        documentos[i] = documentoActualizado;
        return true;
      }
    });

    if (!actualizar) {
      return { error: 'El documento no existe' };
    }

    await copyFileToPath(rutaDocumento, documentos[idDocumento].ruta);

    documentos[idDocumento] = documentoActualizado;

    await writeJSON(`clientes/${idCliente}/servicios/${idServicio}/documentos/documentos.json`, documentos);
    return { error: null };
  } catch (error) {
    return { error: error };
  }
};

export const abrirDocumento = async (idCliente, idServicio, idDocumento) => {
  const documentos = await readJSON(
    `clientes/${idCliente}/servicios/${idServicio}/documentos/documentos.json`
  );

  if (!documentos[idDocumento]) {
    return { error: 'El documento no existe' };
  }

  const documentoEncontrado = documentos.find(
    (documento) => documento.id === idDocumento
  );

  if (!documentoEncontrado) {
    return { error: 'El documento no existe' };
  }

  await openFile(documentoEncontrado.ruta);
};
