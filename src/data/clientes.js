import { readJSON, writeJSON, fileExists } from '../utils/data';

export const obtenerClientes = async () => {
  if (!(await fileExists('clientes.json'))) {
    //Si el archivo no existe, se crea uno vacio.
    await writeJSON('clientes.json', []);
  }

  const clientes = await readJSON('clientes.json');

  return clientes;
};

export const agregarCliente = async (nombre, apellido, documento) => {
  if (!(await fileExists('clientes.json'))) {
    //Si el archivo no existe, se crea uno vacio.
    await writeJSON('clientes.json', []);
  }

  const clientes = await readJSON('clientes.json');

  let nuevoid = 0;

  if (clientes.length > 0) {
    nuevoid = clientes.length;
  }

  const nuevoCliente = {
    id: nuevoid,
    nombre: nombre,
    apellido: apellido,
    documento: documento,
  };

  clientes.push(nuevoCliente);

  writeJSON('clientes.json', clientes);
};

export const actualizarCliente = async (id, nombre, apellido, documento) => {
  if (!(await fileExists('clientes.json'))) {
    //Si el archivo no existe, se crea uno vacio
    await writeJSON('clientes.json', []);
  }

  const clientes = await readJSON('clientes.json');

  if (!clientes[id]) {
    return console.log('El cliente no existe');
  }

  const clienteActualizado = {
    id: id,
    nombre: nombre,
    apellido: apellido,
    documento: documento,
  };

  clientes[id] = clienteActualizado;

  writeJSON('clientes.json', clientes);
};
