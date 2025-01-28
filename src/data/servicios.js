import { readJSON, writeJSON, fileExists, createFile } from '../utils/data';

export const obtenerServiciosCliente = async (idCliente) => {
  try {
    if (!(await fileExists(`${idCliente}`))) {
      return { error: 'El cliente no existe' };
    }

    if (!(await fileExists(`${idCliente}/servicios.json`))) {
      //Si el archivo no existe, se crea vacio.
      await createFile(`${idCliente}/servicios.json`);
      await writeJSON(`${idCliente}/servicios.json`, []);
    }

    const servicios = await readJSON(`${idCliente}/servicios.json`);
    return { servicios: servicios, error: null };
  } catch (error) {
    return { error: error };
  }
};

export const agregarServicio = async (
  idCliente,
  tipoServicio,
  infoServicio
) => {
  try {
    if (!(await fileExists(`${idCliente}`))) {
      return { error: 'El cliente no existe' };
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

    await writeJSON(`${idCliente}/servicios.json`, servicios);
    return { error: null };
  } catch (error) {
    return { error: error };
  }
};

export const actualizarServicio = async (
  idCliente,
  idServicio,
  infoServicio
) => {
  try {
    if (!(await fileExists(`${idCliente}`))) {
      return { error: 'El cliente no existe' };
    }

    if (!(await fileExists(`${idCliente}/servicios.json`))) {
      //Si el archivo no existe, se crea vacio.
      await createFile(`${idCliente}/servicios.json`);
      await writeJSON(`${idCliente}/servicios.json`, []);
    }

    const servicios = await readJSON(`${idCliente}/servicios.json`);

    if (!servicios[idServicio]) {
      return { error: 'El servicio no existe' };
    }

    const servicioActualizado = {
      ...servicios[idServicio],
      ...infoServicio,
    };

    servicios[idServicio] = servicioActualizado;

    await writeJSON(`${idCliente}/servicios.json`, servicios);
    return { error: null };
  } catch (error) {
    return { error: error };
  }
};
