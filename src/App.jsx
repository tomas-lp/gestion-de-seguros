import Home from './pages/Home';
import Cliente from './pages/Cliente';
import { Route, Routes, useLocation } from 'react-router';
import { getCurrentWindow, LogicalSize } from '@tauri-apps/api/window';
import { useEffect } from 'react';
import TitleBar from './components/TitleBar';

export default function App() {
  // const location = useLocation();

  // useEffect(()=>{
  //   console.log('change');
  //   const setWindowSize = async () => {
  //     const bodySizes = document.querySelector('body').getBoundingClientRect();
  //     await getCurrentWindow().setSize(new LogicalSize(bodySizes.width, bodySizes.height));
  //   }
  //   setWindowSize();
  // }, [location])

  return (
    <div className='flex flex-col bg-app-background'>
      {/* <TitleBar /> */}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/cliente/:id' element={<Cliente />} />
      </Routes>
    </div>
  );
}
