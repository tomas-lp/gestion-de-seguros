import { Car, Bike, User, House, Store } from 'lucide-react';

export default function ServiceCard({ tipo, seleccionado, onClick }) {
  return (
    <>
      {tipo === 'automovil' && (
        <div
          className={`flex flex-col w-full h-fit justify-start border rounded-md space-y-4 p-4 select-none cursor-pointer ${
            seleccionado
              ? 'bg-app-pink border-app-pink'
              : 'border-app-border hover:bg-app-border'
          }`}
          onClick={onClick}
        >
          <div
            className={`w-10 h-10 rounded-full text-app-primary font-medium text-sm flex justify-center items-center ${
              seleccionado ? 'bg-app-background' : 'bg-app-pink'
            }`}
          >
            <Car className='w-6' />
          </div>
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
      )}

      {tipo === 'motocicleta' && (
        <div
          className={`flex flex-col w-full h-fit justify-start border rounded-md space-y-4 p-4 select-none cursor-pointer ${
            seleccionado
              ? 'bg-app-purple border-app-purple'
              : 'border-app-border hover:bg-app-border'
          }`}
          onClick={onClick}
        >
          <div
            className={`w-10 h-10 rounded-full text-app-primary font-medium text-sm flex justify-center items-center ${
              seleccionado ? 'bg-app-background' : 'bg-app-purple'
            }`}
          >
            <Bike className='w-6' />
          </div>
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
      )}

      {tipo === 'personal' && (
        <div
          className={`flex flex-col w-full h-fit justify-start border rounded-md space-y-4 p-4 select-none cursor-pointer ${
            seleccionado
              ? 'bg-app-peach border-app-peach'
              : 'border-app-border hover:bg-app-border'
          }`}
          onClick={onClick}
        >
          <div
            className={`w-10 h-10 rounded-full text-app-primary font-medium text-sm flex justify-center items-center ${
              seleccionado ? 'bg-app-background' : 'bg-app-peach'
            }`}
          >
            <User className='w-6' />
          </div>
          <div className='flex flex-col space-y-2 text-xs text-app-primary'>
            <span>
              <strong>Nombre completo:</strong> Nombre de ejemplo
            </span>
            <span>
              <strong>Documento:</strong> 12345678
            </span>
            <span>
              <strong>Fecha de nacimiento:</strong> 01/01/1990
            </span>
            <span>
              <strong>Contrato desde:</strong> 01/01/2025
            </span>
          </div>
        </div>
      )}

      {tipo === 'hogar' && (
        <div
          className={`flex flex-col w-full h-fit justify-start border rounded-md space-y-4 p-4 select-none cursor-pointer ${
            seleccionado
              ? 'bg-app-blue border-app-blue'
              : 'border-app-border hover:bg-app-border'
          }`}
          onClick={onClick}
        >
          <div
            className={`w-10 h-10 rounded-full text-app-primary font-medium text-sm flex justify-center items-center ${
              seleccionado ? 'bg-app-background' : 'bg-app-blue'
            }`}
          >
            <House className='w-6' />
          </div>
          <div className='flex flex-col space-y-2 text-xs text-app-primary'>
            <span>
              <strong>Domicilio:</strong> Domicilio de ejemplo
            </span>
            <span>
              <strong>Ciudad:</strong> Ejemplo
            </span>
            <span>
              <strong>Provincia:</strong> Ejemplo
            </span>
            <span>
              <strong>Contrato desde:</strong> 01/01/2025
            </span>
          </div>
        </div>
      )}

      {tipo === 'comercio' && (
        <div
          className={`flex flex-col w-full h-fit justify-start border rounded-md space-y-4 p-4 select-none cursor-pointer ${
            seleccionado
              ? 'bg-app-red border-app-red'
              : 'border-app-border hover:bg-app-border'
          }`}
          onClick={onClick}
        >
          <div
            className={`w-10 h-10 rounded-full text-app-primary font-medium text-sm flex justify-center items-center ${
              seleccionado ? 'bg-app-background' : 'bg-app-red'
            }`}
          >
            <Store className='w-6' />
          </div>
          <div className='flex flex-col space-y-2 text-xs text-app-primary'>
            <span>
              <strong>Domicilio:</strong> Domicilio de ejemplo
            </span>
            <span>
              <strong>Ciudad:</strong> Ejemplo
            </span>
            <span>
              <strong>Provincia:</strong> Ejemplo
            </span>
            <span>
              <strong>Contrato desde:</strong> 01/01/2025
            </span>
          </div>
        </div>
      )}
    </>
  );
}
