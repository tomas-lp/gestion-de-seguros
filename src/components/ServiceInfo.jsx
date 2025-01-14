import { Upload, FileText, HandCoins } from 'lucide-react';
import { clientes } from '../models/clientes.json';
import { useParams } from 'react-router';
import { useEffect, useState } from 'react';

export default function ServiceInfo({ servicio }) {
  return (
    <div className='bg-app-background w-1/3 h-full flex flex-col justify-start space-y-4 p-4 rounded-md border border-app-border'>
      <div className='flex flex-col w-full justify-center border border-app-border rounded-md space-y-4 p-4'>
        {servicio === 0 ? (
          <span className='text-center text-app-secondary'>
            Seleccione un servicio para ver la informacion asociada.
          </span>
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
  );
}
