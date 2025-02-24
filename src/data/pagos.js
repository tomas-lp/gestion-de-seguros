import {
  readJSON,
  writeJSON,
  fileExists,
  createFile,
  copyFileToPath,
  openFile,
} from '../utils/data';

export const obtenerPagosServicio = async (idCliente, idServicio) => {
  try {
    if (!(await fileExists(`clientes/${idCliente}`))) {
      return { error: 'El cliente no existe' };
    }

    if (!(await fileExists(`clientes/${idCliente}/servicios/${idServicio}/pagos/pagos.json`))) {
      //Si el archivo no existe, se crea vacio.
      await createFile(`clientes/${idCliente}/servicios/${idServicio}/pagos/pagos.json`);
      await writeJSON(`clientes/${idCliente}/servicios/${idServicio}/pagos/pagos.json`, []);
    }

    const pagos = await readJSON(
      `clientes/${idCliente}/servicios/${idServicio}/pagos/pagos.json`
    );
    return { pagos: pagos, error: null };
  } catch (error) {
    return { error: error };
  }
};

export const agregarPago = async (
  cliente,
  servicio,
  anio,
  mes,
) => {
  try {
    const idCliente = cliente.id;
    const idServicio = servicio.id;

    if (!(await fileExists(`clientes/${idCliente}`))) {
      return { error: 'El cliente no existe' };
    }

    if (!(await fileExists(`clientes/${idCliente}/servicios/${idServicio}/pagos/pagos.json`))) {
      //Si el archivo no existe, se crea vacio.
      await createFile(`clientes/${idCliente}/servicios/${idServicio}/pagos/pagos.json`);
      await writeJSON(`clientes/${idCliente}/servicios/${idServicio}/pagos/pagos.json`, []);
    }
    const pagos = await readJSON(
      `clientes/${idCliente}/servicios/${idServicio}/pagos/pagos.json`
    );

    let nuevoid = 0;

    if (pagos.length > 0) {
      nuevoid = pagos[pagos.length - 1].id + 1; //Si ya existen documentos, el nuevo tendra la id siguiente al ultimo.
    }

    const nuevoPago = {
      id: nuevoid,
      anio: anio,
      mes: mes,
    };

    pagos.push(nuevoPago);

    await writeJSON(`clientes/${idCliente}/servicios/${idServicio}/pagos/pagos.json`, pagos);
    return { error: null };
  } catch (error) {
    return { error: error };
  }
};