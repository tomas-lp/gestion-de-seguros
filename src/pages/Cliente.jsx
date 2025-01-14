import { Upload, FileText, HandCoins } from 'lucide-react';
import { clientes } from '../models/clientes.json';
import { useParams } from 'react-router';
import { useEffect, useState } from 'react';

export default function Cliente() {
  const { id } = useParams();
  const [cliente, setCliente] = useState(null);
  const [servicio, setServicio] = useState(0);

  const getClienteById = (id) => {
    return clientes.find((cliente) => cliente.id === id);
  };

  useEffect(() => {
    setCliente(getClienteById(id));
  }, [id]);

  return (
    <div className='bg-app-background flex flex-col justify-start space-y-4 p-4 rounded-md'>
      <span className='text-app-primary font-semibold text-lg'>
        {cliente ? cliente.nombre : 'Cliente'}
      </span>
      <span className='text-app-secondary text-sm'>
        Tiene 3 servicios contratados.
      </span>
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

        <div className='flex flex-col w-full justify-center border border-app-border rounded-md space-y-4 p-4'>
          {servicio === 0 ? (
            <span className='text-center text-app-secondary'>Seleccione un servicio para ver la informacion asociada.</span>
          ) : (
            <>
              <div className='flex flex-col space-y-2'>
                <span className='text-app-primary text-sm'>Documentación</span>
                <button className='flex items-center w-full justify-center border-2 border-app-primary bg-app-primary text-xs text-app-background font-medium py-2 rounded-md gap-2 hover:bg-app-secondary hover:border-app-secondary'>
                  <Upload className='w-4' />
                  Agregar Documento
                </button>
                <div className='flex flex-row space-x-2'>
                  <button className='flex items-center w-full justify-center border-2 border-app-primary text-xs text-app-primary font-medium py-2 px-6 rounded-md gap-2 hover:bg-app-primary hover:text-app-background'>
                    <FileText className='w-4' />
                    Poliza
                  </button>
                  <button className='flex items-center w-fit justify-center text-xs text-app-primary font-medium py-2 px-6 rounded-md gap-2 hover:bg-app-border'>
                    <Upload className='w-4' />
                    Actualizar
                  </button>
                </div>
                <div className='flex flex-row space-x-2'>
                  <button className='flex items-center w-full justify-center border-2 border-app-primary text-xs text-app-primary font-medium py-2 px-6 rounded-md gap-2 hover:bg-app-primary hover:text-app-background'>
                    <FileText className='w-4' />
                    Otro Documento
                  </button>
                  <button className='flex items-center w-fit justify-center text-xs text-app-primary font-medium py-2 px-6 rounded-md gap-2 hover:bg-app-border'>
                    <Upload className='w-4' />
                    Actualizar
                  </button>
                </div>
                <div className='flex flex-row space-x-2'>
                  <button className='flex items-center w-full justify-center border-2 border-app-primary text-xs text-app-primary font-medium py-2 px-6 rounded-md gap-2 hover:bg-app-primary hover:text-app-background'>
                    <FileText className='w-4' />
                    Otro Documento
                  </button>
                  <button className='flex items-center w-fit justify-center text-xs text-app-primary font-medium py-2 px-6 rounded-md gap-2 hover:bg-app-border'>
                    <Upload className='w-4' />
                    Actualizar
                  </button>
                </div>
              </div>

              <div className='flex flex-col space-y-2'>
                <span className='text-app-primary text-sm'>
                  Historial de pagos
                </span>
                <button className='flex items-center w-full justify-center border-2 border-app-primary bg-app-primary text-xs text-app-background font-medium py-2 rounded-md gap-2 hover:bg-app-secondary hover:border-app-secondary'>
                  <HandCoins className='w-4' />
                  Registar Nuevo Pago
                </button>
                <div className='flex flex-col justify-start border border-app-border rounded-md max-h-40 overflow-y-auto'>
                  <div className='flex flex-row items-center justify-between text-app-primary text-xs font-normal border-b border-app-border px-3 py-2'>
                    2025 - Enero
                    <button className='flex items-center justify-center text-xs text-app-primary font-medium py-1 px-6 rounded-md gap-2 hover:bg-app-border'>
                      <FileText className='w-4' />
                      Comprobante
                    </button>
                  </div>
                  <div className='flex flex-row items-center justify-between text-app-primary text-xs font-normal border-b border-app-border px-3 py-2'>
                    2024 - Diciembre
                    <button className='flex items-center justify-center text-xs text-app-primary font-medium py-1 px-6 rounded-md gap-2 hover:bg-app-border'>
                      <FileText className='w-4' />
                      Comprobante
                    </button>
                  </div>
                  <div className='flex flex-row items-center justify-between text-app-primary text-xs font-normal border-b border-app-border px-3 py-2'>
                    2024 - Noviembre
                    <button className='flex items-center justify-center text-xs text-app-primary font-medium py-1 px-6 rounded-md gap-2 hover:bg-app-border'>
                      <FileText className='w-4' />
                      Comprobante
                    </button>
                  </div>
                  <div className='flex flex-row items-center justify-between text-app-primary text-xs font-normal border-b border-app-border px-3 py-2'>
                    2024 - Octubre
                    <button className='flex items-center justify-center text-xs text-app-primary font-medium py-1 px-6 rounded-md gap-2 hover:bg-app-border'>
                      <FileText className='w-4' />
                      Comprobante
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
