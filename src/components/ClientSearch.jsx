import { useEffect, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import AddClientForm from './addClientForm';
import { obtenerClientes } from '../data/clientes';

export default function ClientSearch({ cliente, setCliente }) {
  const [busqueda, setBusqueda] = useState('');
  const [verFormAgregar, setVerFormAgregar] = useState(false);
  const [listaClientes, setListaClientes] = useState([]);
  const [listaFiltrada, setListaFiltrada] = useState([]);

  const handleBusqueda = (e) => {
    setBusqueda(e.target.value);
  };

  const refrescarClientes = async () => {
    const { clientes, error } = await obtenerClientes();
    
    if (!error) {
      setListaClientes(clientes);
    }
  }

  useEffect(()=> {
    if (verFormAgregar === false) {
      refrescarClientes();
    }
  }, [verFormAgregar])

  useEffect(() => {
    const filtrada = listaClientes.filter((cliente) => {
      const nombreCompleto = `${cliente.nombre}, ${cliente.apellido}`
      return nombreCompleto.toLowerCase().includes(busqueda.toLowerCase());
    });
    setListaFiltrada(filtrada);
  }, [busqueda, listaClientes]);

  return (
    <>
      <div className='bg-app-background w-1/3 h-full flex flex-col p-4 space-y-4 rounded-md border border-app-border'>
        <div className='flex flex-row justify-between items-center'>
          <span className='text-app-primary font-semibold text-lg'>
            Mis clientes
          </span>
          <button
            className='flex items-center justify-center border-2 border-app-primary bg-app-primary text-sm text-app-background font-normal px-4 py-1 rounded-md gap-2 hover:bg-app-secondary hover:border-app-secondary'
            onClick={() => setVerFormAgregar(true)}
          >
            <Plus className='w-4' />
            Nuevo cliente
          </button>
        </div>

        <div className='flex flex-row justify-start items-center space-x-4 border-2 border-app-border focus-within:border-app-primary px-4 rounded-md bg-app-border'>
          <label htmlFor='clientInput' className=''>
            <Search className='w-4 text-app-secondary' />
          </label>
          <input
            id='clientInput'
            name='busqueda'
            onChange={handleBusqueda}
            type='text'
            placeholder='Buscar clientes'
            autoComplete='off'
            className='w-full text-app-primary py-3 bg-app-border rounded-md outline-none placeholder:text-app-secondary'
          />
        </div>

        <span className='text-app-primary font-medium text-base select-none'>
          {busqueda === '' ? 'Ultimos clientes' : 'Resultados de la busqueda'}
        </span>
        <div className='flex flex-col justify-start space-y-2 flex-grow overflow-auto'>
          <div className='flex flex-col justify-start border border-app-border rounded-md space-y-4 w-full h-full overflow-auto'>
            <div className='flex flex-col overflow-auto'>
              {[...listaFiltrada.slice(0, 30)].reverse().map((clienteLista) => (
                // Se limita a 30 clientes para evitar que la lista sea muy larga.
                <button
                  key={clienteLista.id}
                  className={`text-base font-normal border-b border-app-border p-3 cursor-pointer ${
                    cliente?.id === clienteLista.id
                      ? 'bg-app-primary text-app-background'
                      : 'text-app-primary hover:bg-app-border'
                  }`}
                  onClick={() => setCliente(clienteLista)}
                >
                  {`${clienteLista.apellido}, ${clienteLista.nombre}`}
                </button>
              ))}

              {listaFiltrada.length === 0 && (
                <span className='text-app-primary text-base font-normal p-3 bg-app-border select-none'>
                  No se encontraron resultados
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {verFormAgregar && (
        <AddClientForm close={() => setVerFormAgregar(false)} />
      )}
    </>
  );
}
