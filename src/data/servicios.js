import { readJSON, writeJSON, fileExists, createFile } from '../utils/data';

export const obtenerServiciosCliente = async (idCliente) => {
  try {
    if (!(await fileExists(`clientes/${idCliente}/servicios/servicios.json`))) {
      //Si el archivo no existe, se crea vacio.
      await createFile(`clientes/${idCliente}/servicios/servicios.json`);
      await writeJSON(`clientes/${idCliente}/servicios/servicios.json`, []);
    }

    const servicios = await readJSON(`clientes/${idCliente}/servicios/servicios.json`);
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
    if (!(await fileExists(`clientes/${idCliente}/servicios/servicios.json`))) {
      //Si el archivo no existe, se crea vacio.
      await createFile(`clientes/${idCliente}/servicios/servicios.json`);
      await writeJSON(`clientes/${idCliente}/servicios/servicios.json`, []);
    }

    const servicios = await readJSON(`clientes/${idCliente}/servicios/servicios.json`);

    let nuevoid = 0;

    if (servicios.length > 0) {
      nuevoid = servicios[servicios.length - 1].id + 1; //Si ya existen servicios, el nuevo tendra la id siguiente al ultimo.
    }

    const nuevoServicio = {
      id: nuevoid,
      tipo: tipoServicio,
      ...infoServicio,
    };

    servicios.push(nuevoServicio);

    await writeJSON(`clientes/${idCliente}/servicios/servicios.json`, servicios);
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
    if (!(await fileExists(`clientes/${idCliente}/servicios/servicios.json`))) {
      //Si el archivo no existe, se crea vacio.
      await createFile(`clientes/${idCliente}/servicios/servicios.json`);
      await writeJSON(`clientes/${idCliente}/servicios/servicios.json`, []);
    }

    const servicios = await readJSON(`clientes/${idCliente}/servicios/servicios.json`);

    const actualizar = servicios.find((servicio, i) => {
      if (servicio.id === idServicio) {
        const servicioActualizado = {
          ...servicios[i],
          ...infoServicio,
        };

        servicios[i] = servicioActualizado;
        return true;
      }
    });

    if (!actualizar) {
      return { error: 'El servicio no existe' };
    }

    await writeJSON(`clientes/${idCliente}/servicios/servicios.json`, servicios);
    return { error: null };
  } catch (error) {
    return { error: error };
  }
};
