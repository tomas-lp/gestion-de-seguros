import { Plus } from 'lucide-react';
import ServiceCard from './ServiceCard';

export default function ServiceSelection({ cliente, servicio, setServicio }) {
  return (
    <div className='bg-app-background w-1/3 h-full flex flex-col justify-start space-y-4 p-4 rounded-md border border-app-border'>
      <div className='flex flex-row justify-between items-center'>
        <div className='flex flex-col'>
          <span className='text-app-primary font-semibold text-lg'>
            {cliente ? cliente.nombre : 'Nombre del cliente'}
          </span>
          <span className='text-app-secondary text-sm'>
            Tiene 3 servicios contratados.
          </span>
        </div>

        <button className='flex items-center justify-center border-2 border-app-primary bg-app-primary text-sm text-app-background font-normal px-4 py-1 rounded-md gap-2 hover:bg-app-secondary hover:border-app-secondary'>
          <Plus className='w-4' />
          Agregar Servicio
        </button>
      </div>
      <div className='flex flex-col space-y-4 flex-grow overflow-auto'>
        <ServiceCard tipo='automovil' onClick={() => setServicio(1)} seleccionado={servicio === 1}/>
        <ServiceCard tipo='motocicleta' onClick={() => setServicio(2)} seleccionado={servicio === 2}/>
        <ServiceCard tipo='personal' onClick={() => setServicio(3)} seleccionado={servicio === 3}/>
        <ServiceCard tipo='hogar' onClick={() => setServicio(4)} seleccionado={servicio === 4}/>
        <ServiceCard tipo='comercio' onClick={() => setServicio(5)} seleccionado={servicio === 5}/>
      </div>
    </div>
  );
}
