import { Upload, FileText, HandCoins, Check } from 'lucide-react';
import { useEffect, useState } from 'react';
import AddDocumentForm from './AddDocumentForm';
import {
  obtenerDocumentosServicio,
  abrirDocumento,
  actualizarDocumento,
} from '../data/documentos';
import { obtenerPagosServicio } from '../data/pagos';
import { selectFileToCopy } from '../utils/data';
import AddPaymentForm from './AddPaymentForm';
import { mesNro } from '../utils/utils';

export default function ServiceInfo({ cliente, servicio }) {
  const [verFormDocumento, setVerFormDocumento] = useState(false);
  const [verFormPago, setVerFormPago] = useState(false);
  const [documentos, setDocumentos] = useState([]);
  const [pagos, setPagos] = useState([]);

  useEffect(() => {
    if (verFormDocumento === false) {
      refrescarDocumentos();
    }

    if (verFormPago === false) {
      refrescarPagos();
    }
  }, [cliente, servicio, verFormDocumento, verFormPago]);

  const refrescarDocumentos = async () => {
    const { documentos, error } = await obtenerDocumentosServicio(
      cliente.id,
      servicio.id
    );

    if (!error) {
      setDocumentos(documentos);
    }
  };

  const refrescarPagos = async () => {
    const { pagos, error } = await obtenerPagosServicio(
      cliente.id,
      servicio.id
    );

    if (!error) {
      const pagosOrdenados = pagos.sort((a, b) => {
        if (a.anio === b.anio) {
          return a.mes - b.mes;
        }
        return a.anio - b.anio;
      });

      const pagosOrdenadosDesc = [...pagosOrdenados].reverse();

      setPagos(pagosOrdenadosDesc);
    }
  };

  const handleAbrirDocumento = (idDocumento) => {
    abrirDocumento(cliente.id, servicio.id, idDocumento);
  };

  const handleActualizarDocumento = async (idDocumento) => {
    const nuevoDocumento = await selectFileToCopy();
    const infoDocumento = {};

    await actualizarDocumento(
      cliente.id,
      servicio.id,
      idDocumento,
      nuevoDocumento,
      infoDocumento
    );
  };

  return (
    <>
      <div className='bg-app-background w-1/3 h-full flex flex-col justify-start space-y-4 p-4 rounded-md border border-app-border'>
        <span className='text-app-primary font-semibold text-lg'>
          Información del servicio
        </span>
        <div className='flex flex-col space-y-2 max-h-[50%] overflow-hidden'>
          <span className='text-app-primary font-medium text-base select-none'>
            Documentación
          </span>
          <button
            className='flex items-center w-full justify-center border-2 border-app-primary bg-app-primary text-xs text-app-background font-medium py-2 rounded-md gap-2 hover:bg-app-secondary hover:border-app-secondary'
            onClick={() => setVerFormDocumento(true)}
          >
            <Upload className='w-4' />
            Agregar Documento
          </button>
          <div className='flex flex-col space-y-2 overflow-auto'>
            {documentos.map((documentoLista) => (
              <div key={documentoLista.id} className='flex flex-row space-x-2'>
                <button
                  className='flex items-center w-full justify-center border-2 border-app-primary text-xs text-app-primary font-medium py-2 px-6 rounded-md gap-2 hover:bg-app-primary hover:text-app-background capitalize'
                  onClick={() => handleAbrirDocumento(documentoLista.id)}
                >
                  <FileText className='w-4' />
                  {documentoLista.tipo}
                </button>
                <button
                  className='flex items-center w-fit justify-center text-xs text-app-primary font-medium py-2 px-6 rounded-md gap-2 hover:bg-app-border'
                  onClick={() => handleActualizarDocumento(documentoLista.id)}
                >
                  <Upload className='w-4' />
                  Actualizar
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className='flex flex-grow flex-col space-y-2 overflow-hidden'>
          <span className='text-app-primary font-medium text-base select-none'>
            Historial de pagos
          </span>
          <button
            className='flex items-center w-full justify-center border-2 border-app-primary bg-app-primary text-xs text-app-background font-medium py-2 rounded-md gap-2 hover:bg-app-secondary hover:border-app-secondary'
            onClick={() => setVerFormPago(true)}
          >
            <HandCoins className='w-4' />
            Registar Nuevo Pago
          </button>
          <div className='flex flex-col justify-start border border-app-border rounded-md flex-grow overflow-y-auto'>
            {pagos.map((pago) => (
              <div className='flex flex-row items-center justify-between text-app-primary text-xs font-normal border-b border-app-border px-3 py-2'>
                {pago.anio} - {mesNro(pago.mes)}
                <div className='flex items-center justify-center text-xs text-green-900 font-medium py-1 px-6 rounded-md gap-2'>
                  <Check className='w-4' />
                  Pagado
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {verFormDocumento && (
        <AddDocumentForm
          close={() => setVerFormDocumento(false)}
          cliente={cliente}
          servicio={servicio}
        />
      )}

      {verFormPago && (
        <AddPaymentForm
          close={() => setVerFormPago(false)}
          cliente={cliente}
          servicio={servicio}
        />
      )}
    </>
  );
}
