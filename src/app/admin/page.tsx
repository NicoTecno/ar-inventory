// @ts-nocheck
'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export default function AdminPanel() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProductos();
  }, []);

  async function fetchProductos() {
    const { data } = await supabase.from('productos').select('*').order('nombre');
    setProductos(data || []);
    setLoading(false);
  }

  async function ajustarStock(id, stockActual, cambio) {
    const nuevoStock = Math.max(0, stockActual + cambio); // Evita stock negativo
    const { error } = await supabase
      .from('productos')
      .update({ stock: nuevoStock })
      .eq('id', id);
    
    if (!error) {
      // Actualización optimista en la interfaz
      setProductos(productos.map(p => p.id === id ? { ...p, stock: nuevoStock } : p));
    }
  }

  if (loading) return <div className="p-10 text-white">Cargando inventario...</div>;

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6 font-sans">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-green-400 tracking-tight">ADMIN STOCK</h1>
        <p className="text-gray-500 mt-2">Control de inventario en tiempo real</p>
      </header>

      <div className="max-w-2xl mx-auto space-y-4">
        {productos.map(p => (
          <div key={p.id} className="bg-gray-900 border border-gray-800 p-6 rounded-2xl shadow-xl flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-center sm:text-left">
              <h2 className="text-xl font-bold text-gray-100">{p.nombre}</h2>
              <p className="text-sm text-green-500 font-mono font-bold">{p.sku}</p>
              <p className="text-xs text-gray-500 uppercase mt-1">Pasillo: {p.pasillo}</p>
            </div>

            <div className="flex items-center bg-black/40 p-2 rounded-full border border-gray-800">
              <button 
                onClick={() => ajustarStock(p.id, p.stock, -1)}
                className="w-12 h-12 flex items-center justify-center bg-gray-800 hover:bg-red-600 rounded-full transition-colors text-2xl font-bold"
              >
                −
              </button>
              
              <div className="px-8 flex flex-col items-center">
                <span className="text-4xl font-black text-white">{p.stock}</span>
                <span className="text-[10px] text-gray-500 uppercase font-bold">Unid</span>
              </div>

              <button 
                onClick={() => ajustarStock(p.id, p.stock, 1)}
                className="w-12 h-12 flex items-center justify-center bg-gray-800 hover:bg-green-600 rounded-full transition-colors text-2xl font-bold"
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}