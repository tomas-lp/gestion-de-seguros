import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { agregarServicio } from '../data/servicios';

export default function AddServiceForm({ close, cliente }) {
  const [tipoServicio, setTipoServicio] = useState('automovil');
  const [dominio, setDominio] = useState('');
  const [marca, setMarca] = useState('');
  const [modelo, setModelo] = useState('');
  const [contratoDesde, setContratoDesde] = useState(
    new Date().toISOString().substring(0, 10)
  );
  const [dataError, setDataError] = useState(false);

  const handleSave = async () => {
    if (tipoServicio === 'automovil' || tipoServicio === 'motocicleta') {
      if (dominio === '' || marca === '' || modelo === '') {
        setDataError(true);
        return console.log('Faltan campos por llenar');
      }
    }

    let infoServicio = {};
    if (tipoServicio === 'automovil' || tipoServicio === 'motocicleta') {
      infoServicio = {
        dominio: dominio,
        marca: marca,
        modelo: modelo,
      };
    }
    infoServicio['contratoDesde'] = contratoDesde;

    const { error } = await agregarServicio(
      cliente.id,
      tipoServicio,
      infoServicio
    );

    if (!error) {
      close();
    }
  };

  return (
    <div className='flex justify-center fixed right-0 top-0 z-10 m-0 overflow-hidden items-center w-full h-full backdrop-blur-sm backdrop-brightness-50'>
      <div className='bg-app-background p-4 flex flex-col space-y-4 w-96 rounded-md shadow-md'>
        <div className='flex flex-row justify-between'>
          <span className='font-semibold text-lg'>Agregar servicio</span>
          <button
            className='w-fit h-fit p-1 hover:bg-app-border rounded-md'
            onClick={close}
          >
            <X className='w-6 h-6 text-app-primary' />
          </button>
        </div>

        <div className='flex flex-col space-y-1'>
          <label htmlFor='tipo' className='font-medium text-sm w-fit'>
            Tipo de servicio
          </label>
          <select
            name='tipo'
            id='tipo'
            className='w-full text-app-primary p-3 bg-app-background border border-app-border rounded-md placeholder:text-app-secondary'
            onChange={(e) => setTipoServicio(e.target.value)}
          >
            <option value='automovil'>Automovil</option>
            <option value='motocicleta'>Motocicleta</option>
            <option value='personal'>Personal</option>
            <option value='hogar'>Hogar</option>
            <option value='comercio'>Comercio</option>
          </select>
        </div>

        {(tipoServicio === 'automovil' || tipoServicio === 'motocicleta') && (
          <>
            <div className='flex flex-col space-y-1'>
              <label htmlFor='dominio' className='font-medium text-sm w-fit'>
                Dominio
              </label>
              <input
                id='dominio'
                type='text'
                placeholder='Ej: ABC123'
                autoComplete='off'
                className={`w-full text-app-primary p-3 bg-app-background border border-app-border rounded-md placeholder:text-app-secondary ${dataError && dominio === '' && 'border-red-500'}`}
                value={dominio}
                onChange={(e) => setDominio(e.target.value)}
              />
            </div>

            <div className='flex flex-col space-y-1'>
              <label htmlFor='marca' className='font-medium text-sm w-fit'>
                Marca
              </label>
              <input
                id='marca'
                type='text'
                placeholder='Ej: Honda'
                autoComplete='off'
                className={`w-full text-app-primary p-3 bg-app-background border border-app-border rounded-md placeholder:text-app-secondary ${dataError && marca === '' && 'border-red-500'}`}
                value={marca}
                onChange={(e) => setMarca(e.target.value)}
              />
            </div>

            <div className='flex flex-col space-y-1'>
              <label htmlFor='modelo' className='font-medium text-sm w-fit'>
                Modelo
              </label>
              <input
                id='modelo'
                type='text'
                placeholder='Ej: Fit'
                autoComplete='off'
                className={`w-full text-app-primary p-3 bg-app-background border border-app-border rounded-md placeholder:text-app-secondary ${dataError && modelo === '' && 'border-red-500'}`}
                value={modelo}
                onChange={(e) => setModelo(e.target.value)}
              />
            </div>
          </>
        )}

        <div className='flex flex-col space-y-1'>
          <label htmlFor='fecha' className='font-medium text-sm w-fit'>
            Contrato desde
          </label>
          <input
            type='date'
            name='fecha'
            id='fecha'
            value={contratoDesde}
            onChange={(e) => setContratoDesde(e.target.value)}
            className='w-full text-app-primary p-3 bg-app-background border border-app-border rounded-md placeholder:text-app-secondary'
          />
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
