import { X } from 'lucide-react';
import { useState } from 'react';
import { agregarPago } from '../data/pagos';
import { mesNro } from '../utils/utils';

export default function AddPaymentForm({ close, cliente, servicio }) {
  const [anio, setAnio] = useState(new Date().getFullYear());
  const [mes, setMes] = useState(new Date().getMonth() + 1);

  const handleSave = async () => {
    if (!anio || !mes) {
      return console.log('Faltan campos por llenar');
    }
    
    const { error } = await agregarPago(cliente, servicio, parseInt(anio), parseInt(mes));

    if (error) {
      return console.log(error);
    }

    close();
  };

  return (
    <div className='flex justify-center fixed right-0 top-0 z-10 m-0 overflow-hidden items-center w-full h-full backdrop-blur-sm backdrop-brightness-50'>
      <div className='bg-app-background p-4 flex flex-col space-y-4 w-96 rounded-md shadow-md'>
        <div className='flex flex-row justify-between'>
          <span className='font-semibold text-lg'>Registrar Pago</span>
          <button
            className='w-fit h-fit p-1 hover:bg-app-border rounded-md'
            onClick={close}
          >
            <X className='w-6 h-6 text-app-primary' />
          </button>
        </div>
        <div className='flex flex-row space-x-4'>
          <div className='flex flex-col space-y-1 w-full'>
            <label htmlFor='tipo' className='font-medium text-sm w-fit'>
              Año
            </label>
            <select
              name='anio'
              id='anio'
              className='w-full text-app-primary p-3 bg-app-background border border-app-border rounded-md placeholder:text-app-secondary'
              onChange={(e) => setAnio(e.target.value)}
            >
              {Array.from({ length: 20 }, (_, i) => (
                // Crea un arreglo con años, seleccionando el año actual por defecto.
                <option
                  selected={2020 + i === new Date().getFullYear()}
                  key={i}
                  value={2020 + i}
                >
                  {2020 + i}
                </option>
              ))}
            </select>
          </div>

          <div className='flex flex-col space-y-1 w-full'>
            <label htmlFor='tipo' className='font-medium text-sm w-fit'>
              Mes
            </label>
            <select
              name='mes'
              id='mes'
              className='w-full text-app-primary p-3 bg-app-background border border-app-border rounded-md placeholder:text-app-secondary'
              onChange={(e) => setMes(e.target.value)}
            >
              {Array.from({ length: 12 }, (_, i) => (
                // Crea un arreglo con los meses del año.
                <option
                  selected={i + 1 === new Date().getMonth() + 1}
                  key={i} 
                  value={i + 1}
                >
                  {i + 1} - {mesNro(i + 1)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className='flex flex-row space-x-4'>
          <button
            className='flex items-center w-fit justify-center border-2 border-app-primary bg-app-primary text-sm text-app-background font-normal px-4 py-2 rounded-md gap-2 hover:bg-app-secondary hover:border-app-secondary'
            onClick={handleSave}
          >
            Guardar
          </button>
          <button
            className='flex items-center w-fit justify-center border border-app-border bg-app-background text-sm text-app-primary font-normal px-4 py-2 rounded-md gap-2 hover:bg-app-border'
            onClick={close}
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}
