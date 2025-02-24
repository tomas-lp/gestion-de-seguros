import { X, Upload } from 'lucide-react';
import { useEffect, useState } from 'react';
import { agregarDocumento } from '../data/documentos';
import { selectFileToCopy } from '../utils/data';

export default function AddDocumentForm({ close, cliente, servicio }) {
  const [documento, setDocumento] = useState(null);
  const [tipoDocumento, setTipoDocumento] = useState('poliza');
  const [otroTipoDocumento, setOtroTipoDocumento] = useState('');
  const [fileError, setFileError] = useState(false);
  const [dataError, setDataError] = useState(false);

  const handleSelectFile = async () => {
    setDocumento(await selectFileToCopy());
  };

  const handleSave = async () => {
    if (!documento) {
      setFileError(true);
      return console.log('Ningun documento seleccionado');
    }

    if (tipoDocumento === 'otro' && otroTipoDocumento === '') {
      setDataError(true);
      return console.log('Falta el tipo de documento');
    }

    let infoDocumento = {};
    let tipo = '';

    if (tipoDocumento === 'otro') {
      tipo = otroTipoDocumento.trim().replaceAll(' ', '-').toLowerCase();
    } else {
      tipo = tipoDocumento;
    }

    const { error } = await agregarDocumento(
      cliente,
      servicio,
      documento,
      tipo,
      infoDocumento
    );

    if (!error) {
      close();
    }
  };

  return (
    <div className='flex justify-center fixed right-0 top-0 z-10 m-0 overflow-hidden items-center w-full h-full backdrop-blur-sm backdrop-brightness-50'>
      <div className='bg-app-background p-4 flex flex-col space-y-4 w-96 rounded-md shadow-md'>
        <div className='flex flex-row justify-between'>
          <span className='font-semibold text-lg'>Agregar Documento</span>
          <button
            className='w-fit h-fit p-1 hover:bg-app-border rounded-md'
            onClick={close}
          >
            <X className='w-6 h-6 text-app-primary' />
          </button>
        </div>

        <div className='flex flex-row space-y-1'>
          <button
            name='documento'
            id='documento'
            className={`flex items-center justify-center gap-2 w-full text-app-secondary p-3 bg-app-background border-2 border-dashed border-app-border rounded-md hover:bg-app-border overflow-hidden whitespace-nowrap ${
              fileError && !documento && 'border-red-500'}`}
            onClick={handleSelectFile}
          >
            <Upload className='w-4' />
            <span className=' max-w-3/4 text-nowrap text-ellipsis overflow-hidden'>
              {documento
                ? documento.split('\\')[documento.split('\\').length - 1] //Muestra solo el nombre del archivo cargado, no la ruta completa.
                : 'Seleccionar Archivo'}
            </span>
          </button>
        </div>

        <div className='flex flex-col space-y-1'>
          <label htmlFor='tipo' className='font-medium text-sm w-fit'>
            Tipo de documento
          </label>
          <select
            name='tipo'
            id='tipo'
            className='w-full text-app-primary p-3 bg-app-background border border-app-border rounded-md placeholder:text-app-secondary'
            onChange={(e) => setTipoDocumento(e.target.value)}
          >
            <option value='poliza'>Poliza</option>
            <option value='factura'>Factura</option>
            {servicio.tipo === 'motocicleta' && (
              <>
                <option value='certificado-circulacion'>
                  Certificado de Circulacion
                </option>
              </>
            )}

            {servicio.tipo === 'automovil' && (
              <>
                <option value='certificado-mercosur'>
                  Certificado Mercosur
                </option>
              </>
            )}
            <option value='otro'>Otro</option>
          </select>

          {tipoDocumento === 'otro' && (
            <input
              id='otroTipo'
              type='text'
              placeholder='Ingrese el tipo de documento...'
              autoComplete='off'
              className={`w-full text-app-primary p-3 bg-app-background border border-app-border rounded-md placeholder:text-app-secondary ${dataError && otroTipoDocumento === '' && 'border-red-500'}`}
              value={otroTipoDocumento}
              onChange={(e) => setOtroTipoDocumento(e.target.value)}
            />
          )}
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
