import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { agregarCliente } from '../data/clientes';

export default function AddClientForm({ close }) {
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [documento, setDocumento] = useState('');
  const [dataError, setDataError] = useState(false);

  useEffect(() => {
    if (documento.length > 8) {
      setDocumento(documento.slice(0, 8));
    }
  }, [documento]);

  const handleSave = async () => {
    if (nombre === '' || apellido === '' || documento === '') {
      setDataError(true);
      return console.log('Faltan datos');
    }

    const { error } = await agregarCliente(nombre, apellido, documento);
    
    if (!error) {
      close();
    }
  };

  return (
    <div className='flex justify-center fixed right-0 top-0 z-10 m-0 overflow-hidden items-center w-full h-full backdrop-blur-sm backdrop-brightness-50'>
      <div className='bg-app-background p-4 flex flex-col space-y-4 w-96 rounded-md shadow-md'>
        <div className='flex flex-row justify-between'>
          <span className='font-semibold text-lg'>Agregar cliente</span>
          <button
            className='w-fit h-fit p-1 hover:bg-app-border rounded-md'
            onClick={close}
          >
            <X className='w-6 h-6 text-app-primary' />
          </button>
        </div>

        <div className='flex flex-col space-y-1'>
          <label htmlFor='nombres' className='font-medium text-sm w-fit'>
            Nombres
          </label>
          <input
            id='nombres'
            type='text'
            placeholder='Juan Pablo'
            autoComplete='off'
            className={`w-full text-app-primary p-3 bg-app-background border border-app-border rounded-md placeholder:text-app-secondary ${dataError && nombre === '' && 'border-red-500'}`}
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <div className='flex flex-col space-y-1'>
          <label htmlFor='apellidos' className='font-medium text-sm w-fit'>
            Apellidos
          </label>
          <input
            id='apellidos'
            type='text'
            placeholder='Perez Gonzalez'
            autoComplete='off'
            className={`w-full text-app-primary p-3 bg-app-background border border-app-border rounded-md placeholder:text-app-secondary ${dataError && apellido === '' && 'border-red-500'}`}
            value={apellido}
            onChange={(e) => setApellido(e.target.value)}
          />
        </div>

        <div className='flex flex-col space-y-1'>
          <label htmlFor='documento' className='font-medium text-sm w-fit'>
            Documento
          </label>
          <input
            id='documento'
            type='number'
            placeholder='12345678'
            maxLength={2}
            autoComplete='off'
            className={`w-full text-app-primary p-3 bg-app-background border border-app-border rounded-md placeholder:text-app-secondary ${dataError && documento === '' && 'border-red-500'}`}
            value={documento}
            onChange={(e) => setDocumento(e.target.value)}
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
