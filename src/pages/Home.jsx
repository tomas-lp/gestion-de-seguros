import { useEffect, useState } from 'react';
import ClientSearch from '../components/ClientSearch';
import ServiceInfo from '../components/ServiceInfo';
import ServiceSelection from '../components/ServiceSelection';
import { createFile } from '../utils/data';
import { obtenerServiciosCliente } from '../data/servicios';

export default function Home() {
  const [cliente, setCliente] = useState(null);
  const [servicio, setServicio] = useState(null);

  async function test() {
    console.log(await obtenerServiciosCliente(1));
  }

  useEffect(() => {test()},[])

  useEffect(() => {
    setServicio(null);
  }, [cliente]);

  return (
    <div className='bg-app-background w-screen h-screen flex flex-row justify-center items-center'>
      <div className='w-full h-full 2xl:max-w-[80%] 2xl:max-h-[75%] max-w-[90%] max-h-[90%] flex flex-row justify-center items-center space-x-4'>
        <ClientSearch cliente={cliente} setCliente={setCliente} />
        {cliente && (
          <ServiceSelection
            cliente={cliente}
            servicio={servicio}
            setServicio={setServicio}
          />
        )}

        {!cliente && (
          <div className='h-full w-[68%] flex flex-col justify-center items-center bg-app-border rounded-md'>
            <span className='text-app-primary opacity-50 font-medium text-xl select-none'>
              Seleccione un cliente
            </span>
          </div>
        )}

        {cliente && servicio && <ServiceInfo servicio={servicio} />}

        {cliente && !servicio && (
          <div className='h-full w-1/3 flex flex-col justify-center items-center bg-app-border rounded-md p-4'>
            <span className='text-app-primary opacity-50 font-medium text-xl select-none'>
              Seleccione un servicio
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
