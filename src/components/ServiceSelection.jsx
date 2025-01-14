import { Plus } from 'lucide-react';
import { clientes } from '../models/clientes.json';
import { useParams } from 'react-router';
import { useEffect, useState } from 'react';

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
      <div className='flex flex-row space-x-4'>
        <div className='flex flex-col h-fit justify-start space-y-4 w-full'>
          <div
            className={`flex flex-col w-full h-fit justify-start border border-app-border rounded-md space-y-4 p-4 cursor-pointer ${
              servicio === 1 ? 'bg-app-purple' : 'hover:bg-app-border'
            }`}
            onClick={() => setServicio(1)}
          >
            <span
              className={`${
                servicio === 1 ? 'bg-app-background' : 'bg-app-purple'
              } w-fit py-1 px-4 rounded-md text-app-primary font-medium text-sm`}
            >
              Automovil
            </span>
            <div className='flex flex-col space-y-2 text-xs text-app-primary'>
              <span>
                <strong>Dominio:</strong> ABC-123
              </span>
              <span>
                <strong>Marca:</strong> Ejemplo
              </span>
              <span>
                <strong>Modelo:</strong> 2015
              </span>
              <span>
                <strong>Contrato desde:</strong> 01/01/2025
              </span>
            </div>
          </div>
          <div
            className={`flex flex-col w-full h-fit justify-start border border-app-border rounded-md space-y-4 p-4 cursor-pointer ${
              servicio === 2
                ? 'bg-app-pink border-app-pink'
                : 'hover:bg-app-border'
            }`}
            onClick={() => setServicio(2)}
          >
            <span
              className={`${
                servicio === 2 ? 'bg-app-background' : 'bg-app-pink'
              } w-fit py-1 px-4 rounded-md text-app-primary font-medium text-sm`}
            >
              Motocicleta
            </span>
            <div className={`flex flex-col space-y-2 text-xs text-app-primary`}>
              <span>
                <strong>Dominio:</strong> ABC-123
              </span>
              <span>
                <strong>Marca:</strong> Ejemplo
              </span>
              <span>
                <strong>Modelo:</strong> 2015
              </span>
              <span>
                <strong>Contrato desde:</strong> 01/01/2025
              </span>
            </div>
          </div>
          <div
            className={`flex flex-col w-full h-fit justify-start border border-app-border rounded-md space-y-4 p-4 cursor-pointer ${
              servicio === 3 ? 'bg-app-purple' : 'hover:bg-app-border'
            }`}
            onClick={() => setServicio(3)}
          >
            <span
              className={`${
                servicio === 3 ? 'bg-app-background' : 'bg-app-purple'
              } w-fit py-1 px-4 rounded-md text-app-primary font-medium text-sm`}
            >
              Automovil
            </span>
            <div className='flex flex-col space-y-2 text-xs text-app-primary'>
              <span>
                <strong>Dominio:</strong> ABC-123
              </span>
              <span>
                <strong>Marca:</strong> Ejemplo
              </span>
              <span>
                <strong>Modelo:</strong> 2015
              </span>
              <span>
                <strong>Contrato desde:</strong> 01/01/2025
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
