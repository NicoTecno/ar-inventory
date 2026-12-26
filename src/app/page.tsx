// import BoxScene from '@/components/BoxScene';

// export default function Home() {
//   return (
//     <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-black text-white">
//       <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm">
//         <h1 className="text-4xl font-bold mb-8 text-center">AR Inventory System</h1>
//         <p className="mb-8 text-center text-gray-400">
//           Día 1: Probando renderizado 3D antes de activar la Realidad Aumentada.
//         </p>
        
//         <BoxScene />
        
//         <div className="mt-8 p-4 border border-gray-700 rounded-lg bg-gray-900">
//           <h2 className="text-green-400 font-bold">Estado del sistema:</h2>
//           <ul className="list-disc ml-5 mt-2">
//             <li>Three.js: Conectado ✅</li>
//             <li>React Three Fiber: Listo ✅</li>
//             <li>Próximo paso: Cámara y Marcadores 🚀</li>
//           </ul>
//         </div>
//       </div>
//     </main>
//   );
// }

'use client'; // Forzamos a que sea un componente de cliente

import dynamic from 'next/dynamic';

// Usamos una ruta relativa para evitar problemas con el alias '@'
const ARScanner = dynamic(() => import('../components/ARScanner'), { 
  ssr: false,
  loading: () => <div className="h-screen w-full bg-black flex items-center justify-center text-white">Cargando Cámara...</div>
});

export default function Home() {
  return (
    <main className="w-full h-screen bg-black overflow-hidden">
      <div className="fixed top-4 left-4 z-50 pointer-events-none">
        <h1 className="text-white text-xl font-bold bg-black/50 p-2 rounded">
          Sistema de Inventario AR
        </h1>
      </div>
      
      <ARScanner />
    </main>
  );
}