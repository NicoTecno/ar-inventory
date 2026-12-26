// @ts-nocheck
'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase'; // Asegúrate de crear este archivo antes

export default function ARScanner() {
  const [producto, setProducto] = useState({
    nombre: "Cargando...",
    sku: "---",
    stock: 0,
    pasillo: "---"
  });

  useEffect(() => {
    // 1. Función para traer los datos reales
    const fetchDatosReales = async () => {
      const { data, error } = await supabase
        .from('productos')
        .select('*')
        .eq('sku', 'PAL-001') // Filtramos por el SKU de tu pala
        .single();

      if (data) {
        setProducto(data);
      } else {
        console.error("Error al conectar con Supabase:", error);
      }
    };

    fetchDatosReales();

    // 2. Suscripción en TIEMPO REAL 
    // Si cambias el stock en el panel de Supabase, el cartel cambia solo.
    const canal = supabase
      .channel('cambios-stock')
      .on('postgres_changes', 
          { event: 'UPDATE', schema: 'public', table: 'productos', filter: 'sku=eq.PAL-001' }, 
          (payload) => {
            setProducto(payload.new);
          }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(canal);
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full bg-black">
      <a-scene 
        mindar-image="imageTargetSrc: /targets.mind; autoStart: true; uiScanning: yes; filterMinCF:0.0001; filterBeta: 0.001;"
        embedded 
        color-space="sRGB" 
        renderer="colorManagement: true, physicallyCorrectLights" 
        vr-mode-ui="enabled: false"
        device-orientation-permission-ui="enabled: false"
        style={{ width: '100vw', height: '100vh' }}
      >
        <a-camera position="0 0 0" look-controls="enabled: false"></a-camera>

        <a-entity mindar-image-target="targetIndex: 0">
          {/* Tarjeta Principal */}
          <a-plane 
            position="0 0.6 0" 
            width="1.2" 
            height="0.6" 
            material="color: #111827; opacity: 0.95; shader: flat"
          ></a-plane>

          {/* Línea decorativa superior */}
          <a-plane 
            position="0 0.89 0.005" 
            width="1.2" 
            height="0.02" 
            material="color: #4ade80"
          ></a-plane>

          {/* TÍTULO DEL PRODUCTO */}
          <a-text 
            value={producto.nombre.toUpperCase()}
            position="-0.55 0.78 0.01"
            color="#4ade80"
            width="2.3"
            font="aileronmsdf"
            align="left"
            anchor="left"
          ></a-text>

          {/* STOCK UNIFICADO */}
          <a-text 
            value={`STOCK: ${producto.stock} UNIDADES`}
            position="-0.55 0.62 0.01"
            color="white"
            width="2.6"
            font="kelsonsans"
            align="left"
            anchor="left"
          ></a-text>

          {/* DETALLES (SKU Y PASILLO) */}
          <a-text 
            value={`UBICACION: PASILLO ${producto.pasillo} | SKU: ${producto.sku}`}
            position="-0.55 0.48 0.01"
            color="#9ca3af"
            width="1.4"
            align="left"
            anchor="left"
          ></a-text>

          {/* Indicador visual de 'Online' */}
          <a-circle
            position="0.52 0.48 0.01"
            radius="0.02"
            color="#4ade80"
          ></a-circle>
        </a-entity>
      </a-scene>
    </div>
  );
}