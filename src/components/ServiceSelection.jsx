import { Plus } from 'lucide-react';
import ServiceCard from './ServiceCard';
import { useEffect, useState } from 'react';
import AddServiceForm from './AddServiceForm';
import { obtenerServiciosCliente } from '../data/servicios';

export default function ServiceSelection({ cliente, servicio, setServicio }) {
  const [listaServicios, setListaServicios] = useState([]);
  const [verFormAgregar, setVerFormAgregar] = useState(false);

  useEffect(() => {
    if (verFormAgregar === false) {
      refrescarServicios();
    }
  }, [cliente, verFormAgregar]);

  const refrescarServicios = async () => {
    const { servicios, error } = await obtenerServiciosCliente(cliente.id);

    if (!error) {
      setListaServicios(servicios);
    }
  };

  return (
    <>
      <div className='bg-app-background w-1/3 h-full flex flex-col justify-start space-y-4 p-4 rounded-md border border-app-border'>
        <div className='flex flex-row justify-between items-center'>
          <div className='flex flex-col'>
            <span className='text-app-primary font-semibold text-lg'>
              {cliente ? cliente.nombre : 'Nombre del cliente'}
            </span>
            <span className='text-app-secondary text-sm'>
              Tiene {listaServicios.length} servicio/s contratados.
            </span>
          </div>

          <button
            className='flex items-center justify-center border-2 border-app-primary bg-app-primary text-sm text-app-background font-normal px-4 py-1 rounded-md gap-2 hover:bg-app-secondary hover:border-app-secondary'
            onClick={() => setVerFormAgregar(true)}
          >
            <Plus className='w-4' />
            Agregar Servicio
          </button>
        </div>
        <div className='flex flex-col space-y-4 flex-grow overflow-auto'>
          {listaServicios.map((servicioLista) => (
            <ServiceCard
              key={servicioLista.id}
              servicio={servicioLista}
              seleccionado={servicioLista.id === servicio?.id}
              onClick={() => setServicio(servicioLista)}
            />
          ))}
        </div>
      </div>

      {verFormAgregar && (
        <AddServiceForm
          close={() => setVerFormAgregar(false)}
          cliente={cliente}
        />
      )}
    </>
  );
}
