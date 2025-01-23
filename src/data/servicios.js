import { readJSON, writeJSON, fileExists, createFile } from '../utils/data';

export const obtenerServiciosCliente = async (idCliente) => {
  if (!(await fileExists(`${idCliente}/servicios.json`))) {
    return console.log('El cliente no existe');
  }
  
  if (!(await fileExists(`${idCliente}/servicios.json`))) {
    //Si el archivo no existe, se crea vacio.
    await createFile(`${idCliente}/servicios.json`);
    await writeJSON(`${idCliente}/servicios.json`, []);
  }

  const servicios = await readJSON(`${idCliente}/servicios.json`);

  return servicios;
};

export const agregarServicio = async (
  idCliente,
  tipoServicio,
  infoServicio
) => {
  if (!(await fileExists(`${idCliente}/servicios.json`))) {
    return console.log('El cliente no existe');
  }

  if (!(await fileExists(`${idCliente}/servicios.json`))) {
    //Si el archivo no existe, se crea vacio.
    await createFile(`${idCliente}/servicios.json`);
    await writeJSON(`${idCliente}/servicios.json`, []);
  }

  const servicios = await readJSON(`${idCliente}/servicios.json`);

  let nuevoid = 0;

  if (servicios.length > 0) {
    nuevoid = servicios.length;
  }

  const nuevoServicio = {
    id: nuevoid,
    tipo: tipoServicio,
    ...infoServicio,
  };

  servicios.push(nuevoServicio);

  writeJSON(`${idCliente}/servicios.json`, servicios);
};

export const actualizarServicio = async (idCliente, idServicio, infoServicio) => {
  if (!(await fileExists(`${idCliente}/servicios.json`))) {
    return console.log('El cliente no existe');
  }

  if (!(await fileExists(`${idCliente}/servicios.json`))) {
    //Si el archivo no existe, se crea vacio.
    await createFile(`${idCliente}/servicios.json`);
    await writeJSON(`${idCliente}/servicios.json`, []);
  }

  const servicios = await readJSON(`${idCliente}/servicios.json`);

  if (!servicios[idServicio]) {
    return console.log('El servicio no existe');
  }
  
  const servicioActualizado = {
    ...servicios[idServicio],
    ...infoServicio,
  };

  servicios[idServicio] = servicioActualizado;

  writeJSON(`${idCliente}/servicios.json`, servicios);
};
