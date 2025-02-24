import { readJSON, writeJSON, fileExists, createFile } from '../utils/data';

export const obtenerClientes = async () => {
  try {
    if (!(await fileExists('clientes/clientes.json'))) {
      //Si el archivo no existe, se crea uno vacio.
      await createFile('clientes/clientes.json');
      await writeJSON('clientes/clientes.json', []);
    }

    const clientes = await readJSON('clientes/clientes.json');
    return { clientes: clientes, error: null };
  } catch (error) {
    return { error: error };
  }
};

export const agregarCliente = async (nombre, apellido, documento) => {
  try {
    if (!(await fileExists('clientes/clientes.json'))) {
      //Si el archivo no existe, se crea uno vacio.
      await createFile('clientes/clientes.json');
      await writeJSON('clientes/clientes.json', []);
    }

    const clientes = await readJSON('clientes/clientes.json');

    let nuevoid = 0;

    if (clientes.length > 0) {
      nuevoid = clientes[clientes.length - 1].id + 1; //Si ya existen clientes, el nuevo tendra la id siguiente al ultimo.
    }

    const nuevoCliente = {
      id: nuevoid,
      nombre: nombre,
      apellido: apellido,
      documento: documento,
    };

    clientes.push(nuevoCliente);

    await writeJSON('clientes/clientes.json', clientes);
    return { error: null };
  } catch (error) {
    return { error: error };
  }
};

export const actualizarCliente = async (id, nombre, apellido, documento) => {
  try {
    if (!(await fileExists('clientes/clientes.json'))) {
      //Si el archivo no existe, se crea uno vacio
      await createFile('clientes/clientes.json');
      await writeJSON('clientes/clientes.json', []);
    }

    const clientes = await readJSON('clientes/clientes.json');

    // if (!clientes[id]) {
    //   return { error: 'El cliente no existe.' };
    // }

    const clienteActualizado = {
      id: id,
      nombre: nombre,
      apellido: apellido,
      documento: documento,
    };

    const actualizar = clientes.find((cliente, i) => {
      if (cliente.id === id) {
        clientes[i] = clienteActualizado;
        return true;
      }
    });

    if (!actualizar) {
      return { error: 'El cliente no existe.' };
    }

    await writeJSON('clientes/clientes.json', clientes);
    return { error: null };
  } catch (error) {
    return { error: error };
  }
};
