'use client';

import React, { useState } from 'react';
import { 
  Flame, 
  Sparkles, 
  Scan, 
  Eye, 
  ShieldCheck, 
  Sun, 
  Moon, 
  ArrowRight,
  Package,
  FileText,
  DollarSign,
  Wrench,
  Users
} from 'lucide-react';

export default function Home() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  const roles = [
    {
      id: 'aseo',
      title: 'PERSONAL DE ASEO',
      subtitle: 'Fichaje y novedades',
      badge: 'TURNO DIARIO',
      description: 'Registra tu entrada y salida con foto y deja constancia en el libro de novedades del turno.',
      icon: Sparkles,
    },
    {
      id: 'bombero',
      title: 'BOMBERO OPERATIVO',
      subtitle: 'Retiro express',
      badge: 'ACCESO RÁPIDO',
      description: 'Escanea o busca material y realiza retiros rápidos de inventario durante la emergencia.',
      icon: Scan,
    },
    {
      id: 'mando',
      title: 'DIRECTIVA / MANDO',
      subtitle: 'Solo lectura + retiros',
      badge: 'SOLO LECTURA',
      description: 'Consulta estadísticas, presupuestos e inventarios del cuartel en modo solo lectura, sin editar ni borrar.',
      icon: Eye,
    },
    {
      id: 'admin',
      title: 'INTENDENTE / ADMIN',
      subtitle: 'Control total del cuartel',
      badge: 'ACCESO TOTAL',
      description: 'Gestión completa de inventarios, presupuestos, mantenciones y control de usuarios.',
      icon: ShieldCheck,
    }
  ];

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white font-sans antialiased">
      {/* Barra superior con patrón de advertencia */}
      <div className="h-2 w-full bg-[repeating-linear-gradient(45deg,#d97706,#d97706_15px,#111_15px,#111_30px)]" />

      {/* Encabezado Principal */}
      <header className="max-w-7xl mx-auto px-6 pt-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-[#e53e3e] p-2.5 rounded-xl text-white shadow-lg shadow-red-900/40">
            <Flame className="w-6 h-6 fill-current" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-wider leading-none">GI 6</h1>
            <p className="text-xs text-neutral-400 font-medium mt-0.5">Intendencia · Cuartel</p>
          </div>
        </div>
        <button className="p-2 rounded-xl border border-neutral-800 bg-neutral-900/80 text-neutral-400 hover:text-white transition">
          <Sun className="w-5 h-5" />
        </button>
      </header>

      {/* Contenido Principal */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Etiqueta superior */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-neutral-800 bg-neutral-900/60 text-xs text-neutral-400 mb-6">
          <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
          GI 6 · Gestión de Intendencia
        </div>

        {/* Título y Descripción */}
        <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4 uppercase">
          <span className="text-[#e53e3e]">GI 6</span> — SELECCIONA TU PERFIL DE ACCESO
        </h2>
        <p className="text-neutral-400 max-w-2xl text-base md:text-lg mb-12">
          Cada rol accede a las herramientas de intendencia que necesita para operar el cuartel de forma segura y ordenada.
        </p>

        {/* Grilla de Tarjetas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <div 
                key={role.id} 
                onClick={() => setSelectedRole(role.id)}
                className="group relative border border-neutral-800/80 hover:border-neutral-700 bg-[#141414] hover:bg-[#181818] p-6 rounded-2xl transition duration-200 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 text-red-500 group-hover:scale-105 transition duration-200">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-md bg-neutral-900 border border-neutral-800 text-neutral-400">
                      {role.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold uppercase tracking-wide text-white group-hover:text-red-500 transition">
                    {role.title}
                  </h3>
                  <p className="text-xs font-semibold text-red-500 mb-3">{role.subtitle}</p>
                  <p className="text-xs text-neutral-400 leading-relaxed">{role.description}</p>
                </div>

                <div className="mt-8 pt-4 border-t border-neutral-900 flex items-center gap-2 text-xs font-bold text-white group-hover:text-red-500 transition">
                  Ingresar <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
      </main> 
    </div>
  )
}
