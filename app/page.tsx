'use client';

import React, { useState } from 'react';
import { 
  Flame, 
  Sparkles, 
  Eye, 
  ShieldCheck, 
  Sun, 
  ArrowRight,
  Package,
  DollarSign,
  Wrench,
  Users,
  Award,
  Plus,
  Trash2,
  Edit
} from 'lucide-react';

export default function Home() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'presupuesto' | 'inventario' | 'usuarios'>('presupuesto');

  // Datos de usuarios actualizados según requerimiento
  const usersList = [
    { name: 'Intendente / Ayudante', role: 'Administrador', email: 'intendencia@sextacoquimbo.cl' },
    { name: 'Director / Capitán', role: 'Directiva (Solo Lectura)', email: 'mando@sextacoquimbo.cl' },
    { name: 'Secretaria, Tesorero, Tenientes (5)', role: 'Oficialidad', email: 'oficialidad@sextacoquimbo.cl' },
    { name: 'Auxiliar de Aseo', role: 'Personal de Aseo', email: 'aseo@sextacoquimbo.cl' }
  ];

  // Roles para la pantalla de selección
  const roles = [
    {
      id: 'aseo',
      title: 'PERSONAL DE ASEO',
      subtitle: 'Fichaje y novedades',
      badge: 'TURNO DIARIO',
      description: 'Registra tu entrada y salida con foto y deja constancia en el libro de novedades.',
      icon: Sparkles,
    },
    {
      id: 'oficialidad',
      title: 'OFICIALIDAD',
      subtitle: 'Retiros (Secretaria, Tesorero, Tenientes)',
      badge: 'ACCESO RÁPIDO',
      description: 'Registro de retiros de insumos de aseo y alimentación, historial propio y consulta.',
      icon: Award,
    },
    {
      id: 'mando',
      title: 'DIRECTIVA / MANDO',
      subtitle: 'Director / Capitán',
      badge: 'SOLO LECTURA',
      description: 'Consulta de presupuestos, inventarios y métricas en modo solo lectura.',
      icon: Eye,
    },
    {
      id: 'admin',
      title: 'INTENDENTE / ADMIN',
      subtitle: 'Control total del cuartel',
      badge: 'ACCESO TOTAL',
      description: 'Gestión completa de insumos, presupuestos de aseo/comida y usuarios.',
      icon: ShieldCheck,
    }
  ];

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white font-sans antialiased pb-12">
      {/* Barra superior de advertencia estilo bomberil */}
      <div className="h-2 w-full bg-[repeating-linear-gradient(45deg,#d97706,#d97706_15px,#111_15px,#111_30px)]" />

      {/* Encabezado Principal */}
      <header className="max-w-7xl mx-auto px-6 pt-8 flex items-center justify-between border-b border-neutral-900 pb-6">
        <div className="flex items-center gap-3">
          <div className="bg-[#e53e3e] p-2.5 rounded-xl text-white shadow-lg shadow-red-900/40">
            <Flame className="w-6 h-6 fill-current" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-wider leading-none">GI 6</h1>
            <p className="text-xs text-neutral-400 font-medium mt-0.5">Intendencia · Cuartel Coquimbo</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {selectedRole && (
            <button 
              onClick={() => setSelectedRole(null)}
              className="text-xs bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-lg text-neutral-300 hover:text-white"
            >
              Cambiar Rol ({selectedRole.toUpperCase()})
            </button>
          )}
          <button className="p-2 rounded-xl border border-neutral-800 bg-neutral-900/80 text-neutral-400 hover:text-white">
            <Sun className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {!selectedRole ? (
          /* PANTALLA 1: SELECCIÓN DE ROLES */
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-neutral-800 bg-neutral-900/60 text-xs text-neutral-400 mb-6">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              GI 6 · Gestión de Intendencia
            </div>

            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4 uppercase">
              <span className="text-[#e53e3e]">GI 6</span> — SELECCIONA TU PERFIL DE ACCESO
            </h2>
            <p className="text-neutral-400 max-w-2xl text-base md:text-lg mb-10">
              Cada rol accede a las herramientas que necesita para operar el cuartel de forma ordenada.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {roles.map((role) => {
                const Icon = role.icon;
                return (
                  <div 
                    key={role.id} 
                    onClick={() => setSelectedRole(role.id)}
                    className="group border border-neutral-800/80 hover:border-neutral-700 bg-[#141414] hover:bg-[#181818] p-6 rounded-2xl transition duration-200 flex flex-col justify-between cursor-pointer"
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
          </div>
        ) : (
          /* PANTALLA 2: DASHBOARD DE INTENDENCIA (ASEO Y ALIMENTACIÓN) */
          <div>
            {/* Navegación por pestañas */}
            <div className="flex items-center gap-2 mb-8 border-b border-neutral-800 pb-4 overflow-x-auto">
              <button 
                onClick={() => setActiveTab('presupuesto')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'presupuesto' ? 'bg-red-600 text-white' : 'bg-neutral-900 text-neutral-400 hover:text-white'}`}
              >
                <DollarSign className="w-4 h-4" /> Presupuestos
              </button>
              <button 
                onClick={() => setActiveTab('inventario')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'inventario' ? 'bg-red-600 text-white' : 'bg-neutral-900 text-neutral-400 hover:text-white'}`}
              >
                <Package className="w-4 h-4" /> Inventario Aseo / Comida
              </button>
              <button 
                onClick={() => setActiveTab('usuarios')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'usuarios' ? 'bg-red-600 text-white' : 'bg-neutral-900 text-neutral-400 hover:text-white'}`}
              >
                <Users className="w-4 h-4" /> Usuarios GI 6
              </button>
            </div>

            {/* VISTA 1: PRESUPUESTOS (SOLO ASEO Y COMIDA) */}
            {activeTab === 'presupuesto' && (
              <div className="space-y-8">
                {/* Métricas Superiores */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-[#141414] border border-neutral-800 p-5 rounded-2xl">
                    <p className="text-xs text-neutral-400 uppercase font-semibold">PRESUPUESTO ANUAL</p>
                    <h3 className="text-2xl font-black mt-1">$2.500.000</h3>
                    <p className="text-[11px] text-neutral-500 mt-1">Asignado total Aseo/Alimentos</p>
                  </div>
                  <div className="bg-[#141414] border border-neutral-800 p-5 rounded-2xl">
                    <p className="text-xs text-neutral-400 uppercase font-semibold">EJECUCIÓN</p>
                    <h3 className="text-2xl font-black text-red-500 mt-1">71%</h3>
                    <p className="text-[11px] text-neutral-500 mt-1">$1.790.000 gastado</p>
                  </div>
                  <div className="bg-[#141414] border border-neutral-800 p-5 rounded-2xl">
                    <p className="text-xs text-neutral-400 uppercase font-semibold">STOCK CRÍTICO</p>
                    <h3 className="text-2xl font-black mt-1">2 Alertas</h3>
                    <p className="text-[11px] text-neutral-500 mt-1">Cloro 5L y Café</p>
                  </div>
                  <div className="bg-[#141414] border border-neutral-800 p-5 rounded-2xl">
                    <p className="text-xs text-neutral-400 uppercase font-semibold">ÓRDENES PENDIENTES</p>
                    <h3 className="text-2xl font-black mt-1">1 Compra</h3>
                    <p className="text-[11px] text-neutral-500 mt-1">Reposición Despensa</p>
                  </div>
                </div>

                {/* Ejecución por Línea */}
                <div className="bg-[#141414] border border-neutral-800 p-6 rounded-2xl">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold uppercase tracking-wide">EJECUCIÓN POR LÍNEA DE COSTO</h3>
                    {selectedRole === 'admin' && (
                      <button className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1.5 rounded-lg font-semibold">
                        <Plus className="w-4 h-4" /> Nueva Línea
                      </button>
                    )}
                  </div>

                  <div className="space-y-6">
                    {/* Alimentación */}
                    <div>
                      <div className="flex justify-between text-sm font-semibold mb-2">
                        <span>Alimentación y Despensa</span>
                        <span>$1.180.000 / $1.600.000 <span className="text-red-500 ml-2">(73%)</span></span>
                      </div>
                      <div className="w-full h-3 bg-neutral-900 rounded-full overflow-hidden border border-neutral-800">
                        <div className="h-full bg-red-600 rounded-full" style={{ width: '73%' }} />
                      </div>
                    </div>

                    {/* Insumos de Aseo */}
                    <div>
                      <div className="flex justify-between text-sm font-semibold mb-2">
                        <span>Insumos de Aseo y Limpieza</span>
                        <span>$610.000 / $900.000 <span className="text-red-500 ml-2">(67%)</span></span>
                      </div>
                      <div className="w-full h-3 bg-neutral-900 rounded-full overflow-hidden border border-neutral-800">
                        <div className="h-full bg-red-600 rounded-full" style={{ width: '67%' }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* VISTA 2: INVENTARIO */}
            {activeTab === 'inventario' && (
              <div className="bg-[#141414] border border-neutral-800 p-6 rounded-2xl">
                <h3 className="text-lg font-bold uppercase tracking-wide mb-6">Inventario de Aseo y Alimentación</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-neutral-900 text-neutral-400 uppercase font-semibold">
                      <tr>
                        <th className="p-3">Estado</th>
                        <th className="p-3">Producto</th>
                        <th className="p-3">Ubicación</th>
                        <th className="p-3">Stock Actual / Mín</th>
                        <th className="p-3">Acción</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-900">
                      <tr>
                        <td className="p-3"><span className="px-2 py-0.5 rounded bg-green-950 text-green-400 font-semibold">Óptimo</span></td>
                        <td className="p-3 font-semibold">Café en Grano 500g</td>
                        <td className="p-3 text-neutral-400">Cocina / Repisa 1</td>
                        <td className="p-3">12 paq / 5 paq</td>
                        <td className="p-3"><button className="bg-neutral-900 border border-neutral-800 px-2.5 py-1 rounded text-white hover:border-red-500">Registrar Retiro</button></td>
                      </tr>
                      <tr>
                        <td className="p-3"><span className="px-2 py-0.5 rounded bg-red-950 text-red-400 font-semibold">Crítico</span></td>
                        <td className="p-3 font-semibold">Cloro Multiuso 5L</td>
                        <td className="p-3 text-neutral-400">Bodega Aseo</td>
                        <td className="p-3">1 bidón / 4 bidones</td>
                        <td className="p-3"><button className="bg-neutral-900 border border-neutral-800 px-2.5 py-1 rounded text-white hover:border-red-500">Registrar Retiro</button></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* VISTA 3: USUARIOS */}
            {activeTab === 'usuarios' && (
              <div className="bg-[#141414] border border-neutral-800 p-6 rounded-2xl">
                <h3 className="text-lg font-bold uppercase tracking-wide mb-6">Usuarios Registrados en GI 6</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-neutral-900 text-neutral-400 uppercase font-semibold">
                      <tr>
                        <th className="p-3">Nombre / Cargo</th>
                        <th className="p-3">Rol asignado</th>
                        <th className="p-3">Correo</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-900">
                      {usersList.map((user, idx) => (
                        <tr key={idx}>
                          <td className="p-3 font-semibold text-white">{user.name}</td>
                          <td className="p-3"><span className="px-2.5 py-1 rounded-md bg-neutral-900 border border-neutral-800 text-red-500 font-bold">{user.role}</span></td>
                          <td className="p-3 text-neutral-400">{user.email}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
