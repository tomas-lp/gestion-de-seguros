import { Minus, X, ArrowLeft } from 'lucide-react';
import { getCurrentWindow } from '@tauri-apps/api/window';
import { Link, useLocation } from 'react-router';

export default function TitleBar() {
  const location = useLocation();

  const handleClose = async () => {
    await getCurrentWindow().close();
  };

  const handleMinimize = async () => {
    await getCurrentWindow().minimize();
  };

  return (
    <div
      data-tauri-drag-region
      className='bg-app-primary w-full m-0 py-1 px-4 flex flex-row justify-between'
    >
      <div className='flex flex-row space-x-2'>
        {location.pathname !== '/' && (
          <Link to='/'>
            <ArrowLeft className='text-app-background w-5 cursor-pointer' />
          </Link>
        )}
        <span className='text-app-background select-none'>
          Gestion de seguros
        </span>
      </div>
      <div className='flex flex-row text-app-background space-x-2'>
        <Minus
          id='titlebar-minimize'
          className='w-5 cursor-pointer'
          onClick={handleMinimize}
        />
        <X className='w-5 cursor-pointer' onClick={handleClose} />
      </div>
    </div>
  );
}
