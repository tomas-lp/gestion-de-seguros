import { useEffect, useState } from 'react';

import { Plus } from 'lucide-react';
import { Link } from 'react-router';
import { clientes } from '../models/clientes.json';

export default function Home() {
  const [busqueda, setBusqueda] = useState('');
  const [listaClientes, setListaClientes] = useState(clientes);

  const handleBusqueda = (e) => {
    setBusqueda(e.target.value);
  }

  useEffect(() => {
    const listaFiltrada = clientes.filter((cliente) => {
      return cliente.nombre.toLowerCase().includes(busqueda.toLowerCase());
    })
    setListaClientes(listaFiltrada);
  }, [busqueda]);

  return (
    <div className='bg-app-background w-full flex flex-col justify-start p-4 space-y-4 rounded-md'>
      <input
        onChange={handleBusqueda}
        type='text'
        placeholder='Buscar clientes'
        autoComplete='off'
        className='w-full bg-app-border text-app-primary p-4 rounded-md focus:outline-1 placeholder:text-app-secondary'
      />

      <div className='flex flex-col justify-start space-y-2'>
        <span className='text-app-primary font-bold text-base select-none'>
          {(busqueda === '') ? 'Ultimos clientes' : 'Resultados de la busqueda'}
        </span>
        <div className='flex flex-col justify-start border border-app-border rounded-md space-y-4'>
          <div className='flex flex-col h-64 overflow-y-auto'>
            {listaClientes.map((cliente) => (
              <Link to={`/cliente/${cliente.id}`} key={cliente.id} className='text-app-primary text-base font-normal border-b border-app-border p-3 cursor-pointer hover:bg-app-border'>
                {cliente.nombre}
              </Link>))
            }

            {listaClientes.length === 0 && (
              <span className='text-app-primary text-base font-normal p-3 bg-app-border select-none'>
                No se encontraron resultados
              </span>
            )}
          </div>
        </div>
      </div>

      <Link
        to='/'
        className='flex items-center justify-center bg-app-primary text-app-background font-medium p-3 rounded-md gap-2 hover:bg-app-secondary select-none'
      >
        <Plus className='w-5' />
        Nuevo cliente
      </Link>
    </div>
  );
}
