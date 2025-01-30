import { Car, Bike, User, House, Store } from 'lucide-react';

export default function ServiceCard({ servicio, seleccionado, onClick }) {
  return (
    <>
      {servicio.tipo === 'automovil' && (
        <div
          className={`flex flex-col w-full h-fit justify-start border rounded-md space-y-4 p-4 select-none cursor-pointer ${
            seleccionado
              ? 'bg-app-pink border-app-pink'
              : 'border-app-border hover:bg-app-border'
          }`}
          onClick={onClick}
        >
          <div className='flex flex-row space-x-2 items-center'>
            <div
              className={`w-10 h-10 rounded-full text-app-primary font-medium text-sm flex justify-center items-center ${
                seleccionado ? 'bg-app-background' : 'bg-app-pink'
              }`}
            >
              <Car className='w-6' />
            </div>

            <span className='font-medium'>Automovil</span>
          </div>
          <div className='flex flex-col space-y-2 text-xs text-app-primary'>
            <span>
              <strong>Dominio: </strong> {servicio.dominio}
            </span>
            <span>
              <strong>Marca: </strong> {servicio.marca}
            </span>
            <span>
              <strong>Modelo: </strong> {servicio.modelo}
            </span>
            <span>
              <strong>Contrato desde: </strong> {servicio.contratoDesde}
            </span>
          </div>
        </div>
      )}

      {servicio.tipo === 'motocicleta' && (
        <div
          className={`flex flex-col w-full h-fit justify-start border rounded-md space-y-4 p-4 select-none cursor-pointer ${
            seleccionado
              ? 'bg-app-purple border-app-purple'
              : 'border-app-border hover:bg-app-border'
          }`}
          onClick={onClick}
        >
          <div className='flex flex-row space-x-2 items-center'>
            <div
              className={`w-10 h-10 rounded-full text-app-primary font-medium text-sm flex justify-center items-center ${
                seleccionado ? 'bg-app-background' : 'bg-app-purple'
              }`}
            >
              <Bike className='w-6' />
            </div>

            <span className='font-medium'>Motocicleta</span>
          </div>
          <div className='flex flex-col space-y-2 text-xs text-app-primary'>
            <span>
              <strong>Dominio: </strong> {servicio.dominio}
            </span>
            <span>
              <strong>Marca: </strong> {servicio.marca}
            </span>
            <span>
              <strong>Modelo: </strong> {servicio.modelo}
            </span>
            <span>
              <strong>Contrato desde: </strong> {servicio.contratoDesde}
            </span>
          </div>
        </div>
      )}

      {servicio.tipo === 'personal' && (
        <div
          className={`flex flex-col w-full h-fit justify-start border rounded-md space-y-4 p-4 select-none cursor-pointer ${
            seleccionado
              ? 'bg-app-peach border-app-peach'
              : 'border-app-border hover:bg-app-border'
          }`}
          onClick={onClick}
        >
          <div className='flex flex-row space-x-2 items-center'>
            <div
              className={`w-10 h-10 rounded-full text-app-primary font-medium text-sm flex justify-center items-center ${
                seleccionado ? 'bg-app-background' : 'bg-app-peach'
              }`}
            >
              <User className='w-6' />
            </div>

            <span className='font-medium'>Personal</span>
          </div>
          <div className='flex flex-col space-y-2 text-xs text-app-primary'>
            <span>
              <strong>Contrato desde:</strong> {servicio.contratoDesde}
            </span>
          </div>
        </div>
      )}

      {servicio.tipo === 'hogar' && (
        <div
          className={`flex flex-col w-full h-fit justify-start border rounded-md space-y-4 p-4 select-none cursor-pointer ${
            seleccionado
              ? 'bg-app-blue border-app-blue'
              : 'border-app-border hover:bg-app-border'
          }`}
          onClick={onClick}
        >
          <div className='flex flex-row space-x-2 items-center'>
            <div
              className={`w-10 h-10 rounded-full text-app-primary font-medium text-sm flex justify-center items-center ${
                seleccionado ? 'bg-app-background' : 'bg-app-blue'
              }`}
            >
              <House className='w-6' />
            </div>
            
            <span className='font-medium'>Hogar</span>
          </div>
          <div className='flex flex-col space-y-2 text-xs text-app-primary'>
            <span>
              <strong>Contrato desde:</strong> {servicio.contratoDesde}
            </span>
          </div>
        </div>
      )}

      {servicio.tipo === 'comercio' && (
        <div
          className={`flex flex-col w-full h-fit justify-start border rounded-md space-y-4 p-4 select-none cursor-pointer ${
            seleccionado
              ? 'bg-app-red border-app-red'
              : 'border-app-border hover:bg-app-border'
          }`}
          onClick={onClick}
        >
          <div className='flex flex-row space-x-2 items-center'>
            <div
              className={`w-10 h-10 rounded-full text-app-primary font-medium text-sm flex justify-center items-center ${
                seleccionado ? 'bg-app-background' : 'bg-app-red'
              }`}
            >
              <Store className='w-6' />
            </div>
            
            <span className='font-medium'>Comercio</span>
          </div>
          <div className='flex flex-col space-y-2 text-xs text-app-primary'>
            <span>
              <strong>Contrato desde:</strong> {servicio.contratoDesde}
            </span>
          </div>
        </div>
      )}
    </>
  );
}
