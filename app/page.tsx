"use client"

import React, { useState } from 'react'
import { 
  Shield, Package, AlertTriangle, ShoppingCart, DollarSign, 
  Lightbulb, Wrench, Sparkles, Calendar, Users, Camera, 
  LogOut, CheckCircle, FileText, Sun, Moon, Search, Plus, Filter, Lock, Eye
} from 'lucide-react'

// Roles oficializados para GI 6
type UserRole = 'ADMIN' | 'MANDO' | 'OFICIALIDAD' | 'ASEO'

export default function GI6Dashboard() {
  const [currentRole, setCurrentRole] = useState<UserRole>('ADMIN')
  const [darkMode, setDarkMode] = useState(true)
  const [activeTab, setActiveTab] = useState('inventory')

  // Datos simulados de resumen del cuartel
  const stats = [
    { title: 'Stock Actual', value: '142 items', icon: Package, color: 'text-blue-500' },
    { title: 'Stock Crítico', value: '3 productos', icon: AlertTriangle, color: 'text-red-500' },
    { title: 'Presupuesto Alimentos', value: '$1.180.000 / $2.5M', icon: DollarSign, color: 'text-green-500' },
    { title: 'Novedades Pendientes', value: '2 alertas', icon: Wrench, color: 'text-yellow-500' },
  ]

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} transition-colors duration-200`}>
      
      {/* BARRA SUPERIOR (NAVBAR) - GI 6 COQUIMBO */}
      <header className={`border-b ${darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'} px-4 py-3 sticky top-0 z-50`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          
          {/* Logo Oficial de la Sexta Compañía */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-red-800 text-yellow-400 font-black text-xl tracking-wider shadow-lg shadow-red-900/40 border border-yellow-500/40">
              <span>6</span>
              <span className="absolute -bottom-1 -right-1 text-[9px] bg-yellow-500 text-black px-1 rounded-full font-bold">COQ</span>
            </div>
            <div>
              <h1 className="font-extrabold text-xl tracking-tight leading-none flex items-center gap-2">
                GI 6 <span className="text-xs px-2 py-0.5 rounded bg-red-600/20 text-red-400 border border-red-500/30">Coquimbo</span>
              </h1>
              <p className="text-xs text-slate-400">Gestión de Intendencia - 6ª Compañía</p>
            </div>
          </div>

          {/* Selector de Rol y Modo Oscuro */}
          <div className="flex items-center gap-3">
            <select 
              value={currentRole}
              onChange={(e) => setCurrentRole(e.target.value as UserRole)}
              className={`text-xs font-semibold px-3 py-1.5 rounded-lg border ${darkMode ? 'bg-slate-800 border-slate-700 text-slate-200' : 'bg-slate-100 border-slate-300 text-slate-800'} focus:outline-none`}
            >
              <option value="ADMIN">👑 Administrador (Intendente / Ayudante)</option>
              <option value="MANDO">🎖️ Mando / Directiva (Director / Capitán - Solo Lectura + Retiros)</option>
              <option value="OFICIALIDAD">👨‍🚒 Oficialidad (Secretaria, Tesorero, Tenientes)</option>
              <option value="ASEO">🧹 Personal de Aseo (Control Horario)</option>
            </select>

            <button 
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg border ${darkMode ? 'border-slate-700 bg-slate-800 hover:bg-slate-700' : 'border-slate-300 bg-slate-100 hover:bg-slate-200'}`}
              title="Cambiar tema"
            >
              {darkMode ? <Sun size={16} className="text-yellow-400" /> : <Moon size={16} className="text-slate-600" />}
            </button>
          </div>
        </div>
      </header>

      {/* CONTENIDO PRINCIPAL SEGÚN EL ROL */}
      <main className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">

        {/* Banner informativo de modo "Solo Lectura" para el Mando */}
        {currentRole === 'MANDO' && (
          <div className="p-3 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-xl text-xs flex items-center gap-2">
            <Eye size={16} />
            <span><strong>Modo Mando / Directiva:</strong> Tienes acceso total para visualizar estadísticas, presupuestos e inventarios y realizar retiros, pero la edición de registros está deshabilitada.</span>
          </div>
        )}

        {/* --- VISTA EXCLUSIVA PERSONAL DE ASEO --- */}
        {currentRole === 'ASEO' ? (
          <section className="max-w-md mx-auto space-y-6 pt-4">
            <div className={`p-6 rounded-2xl border text-center ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} shadow-xl`}>
              <h2 className="text-lg font-bold mb-1">Control Horario - Personal de Aseo</h2>
              <p className="text-xs text-slate-400 mb-6">Registro de asistencia con foto de evidencia</p>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <button className="flex flex-col items-center justify-center p-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition shadow-lg shadow-emerald-900/30">
                  <Camera className="mb-2" size={28} />
                  <span>🟢 Iniciar Turno</span>
                </button>
                <button className="flex flex-col items-center justify-center p-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold transition shadow-lg shadow-rose-900/30">
                  <LogOut className="mb-2" size={28} />
                  <span>🔴 Finalizar Turno</span>
                </button>
              </div>

              <div className="border-t border-slate-800 pt-4 text-left">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">📖 Libro de Novedades del Cuartel</h3>
                <textarea 
                  rows={3} 
                  placeholder="Informar novedades, falta de insumos o fallas..." 
                  className={`w-full p-3 text-xs rounded-xl border ${darkMode ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300'} mb-3 focus:outline-none`}
                />
                <button className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg border border-slate-700 flex items-center justify-center gap-2">
                  <Plus size={14} /> Registrar Novedad
                </button>
              </div>
            </div>
          </section>
        ) : (
          /* --- VISTA ADMIN / MANDO / OFICIALIDAD --- */
          <>
            {/* Tarjetas de Resumen (Stats) */}
            <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((s, idx) => {
                const IconComponent = s.icon
                return (
                  <div key={idx} className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} shadow-sm`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-slate-400">{s.title}</span>
                      <IconComponent className={s.color} size={18} />
                    </div>
                    <div className="text-lg font-bold">{s.value}</div>
                  </div>
                )
              })}
            </section>

            {/* Navegación por Módulos */}
            <div className="flex gap-2 border-b border-slate-800 pb-2 overflow-x-auto">
              {['inventory', 'withdrawals', 'budget', 'maintenance', 'users'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold capitalize whitespace-nowrap transition ${
                    activeTab === tab 
                      ? 'bg-red-600 text-white shadow-md shadow-red-900/30' 
                      : darkMode ? 'text-slate-400 hover:bg-slate-900' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {tab === 'inventory' && '📦 Inventario'}
                  {tab === 'withdrawals' && '📉 Retiros (Oficialidad)'}
                  {tab === 'budget' && '💰 Presupuestos'}
                  {tab === 'maintenance' && '💡 Mantenciones & Novedades'}
                  {tab === 'users' && '👥 Usuarios GI 6'}
                </button>
              ))}
            </div>

            {/* MÓDULO INVENTARIO */}
            {activeTab === 'inventory' && (
              <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
                  <div className="relative w-full md:w-72">
                    <Search className="absolute left-3 top-2.5 text-slate-500" size={16} />
                    <input 
                      type="text" 
                      placeholder="Buscar insumo por nombre o código..." 
                      className={`w-full pl-9 pr-4 py-2 text-xs rounded-xl border ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-300'} focus:outline-none`}
                    />
                  </div>

                  {currentRole === 'ADMIN' ? (
                    <button className="w-full md:w-auto px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2">
                      <Plus size={16} /> Agregar Producto
                    </button>
                  ) : (
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Lock size={12} /> Modificación restringida a Intendencia
                    </span>
                  )}
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className={`border-b ${darkMode ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'}`}>
                        <th className="pb-3">Estado</th>
                        <th className="pb-3">Producto</th>
                        <th className="pb-3">Ubicación</th>
                        <th className="pb-3">Stock Actual</th>
                        <th className="pb-3">Stock Mín/Crit</th>
                        <th className="pb-3 text-right">Acción</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      <tr>
                        <td className="py-3"><span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold">🟢 Óptimo</span></td>
                        <td className="py-3 font-semibold">Café Grano 500g</td>
                        <td className="py-3 text-slate-400">Cocina / Repisa 1</td>
                        <td className="py-3 font-bold">12 paq</td>
                        <td className="py-3 text-slate-400">5 / 2</td>
                        <td className="py-3 text-right">
                          <button className="px-3 py-1 bg-red-600 hover:bg-red-500 text-white rounded-lg font-semibold">Registrar Retiro</button>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3"><span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 font-bold">🔴 Crítico</span></td>
                        <td className="py-3 font-semibold">Cloro Multiuso 5L</td>
                        <td className="py-3 text-slate-400">Bodega Aseo</td>
                        <td className="py-3 font-bold text-rose-400">1 bidón</td>
                        <td className="py-3 text-slate-400">4 / 2</td>
                        <td className="py-3 text-right">
                          <button className="px-3 py-1 bg-red-600 hover:bg-red-500 text-white rounded-lg font-semibold">Registrar Retiro</button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* MÓDULO GESTIÓN DE USUARIOS DE GI 6 */}
            {activeTab === 'users' && (
              <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <h3 className="font-bold text-sm mb-4">Usuarios Registrados en GI 6</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-slate-800/50 rounded-xl flex justify-between items-center text-xs">
                    <div>
                      <p className="font-bold">Intendente / Ayudante</p>
                      <p className="text-slate-400">intendencia@sextacoquimbo.cl</p>
                    </div>
                    <span className="px-2 py-1 rounded bg-purple-500/20 text-purple-300 font-bold">👑 Administrador</span>
                  </div>
                  <div className="p-3 bg-slate-800/50 rounded-xl flex justify-between items-center text-xs">
                    <div>
                      <p className="font-bold">Director / Capitán</p>
                      <p className="text-slate-400">mando@sextacoquimbo.cl</p>
                    </div>
                    <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 font-bold">🎖️ Directiva (Solo Lectura)</span>
                  </div>
                  <div className="p-3 bg-slate-800/50 rounded-xl flex justify-between items-center text-xs">
                    <div>
                      <p className="font-bold">Secretaria, Tesorero, Tenientes (5)</p>
                      <p className="text-slate-400">oficialidad@sextacoquimbo.cl</p>
                    </div>
                    <span className="px-2 py-1 rounded bg-blue-500/20 text-blue-300 font-bold">👨‍🚒 Oficialidad</span>
                  </div>
                  <div className="p-3 bg-slate-800/50 rounded-xl flex justify-between items-center text-xs">
                    <div>
                      <p className="font-bold">Personal de Aseo</p>
                      <p className="text-slate-400">aseo@sextacoquimbo.cl</p>
                    </div>
                    <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-bold">🧹 Personal de Aseo</span>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </main> 
    </div>
  )
}
