"use client";

import { useState } from "react";
import {
  Car,
  Users,
  FileText,
  Package,
  DollarSign,
  BarChart3,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  Home,
  ShoppingCart,
  TrendingUp,
  FileCheck,
  Upload,
  Download,
  Calculator,
  Archive,
  MessageSquare,
  Megaphone,
  FileSignature,
  CreditCard,
  Globe,
  Plus,
  Building2,
  Wrench,
  Shield,
  Smartphone,
  ClipboardCheck,
} from "lucide-react";

export default function FedderalDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeModule, setActiveModule] = useState("dashboard");

  const mainModules = [
    { id: "dashboard", name: "Dashboard", icon: Home },
    { id: "vehicles", name: "Veículos", icon: Car },
    { id: "clients", name: "Clientes & Fornecedores", icon: Users },
    { id: "invoices", name: "Notas Fiscais", icon: FileText },
    { id: "stock", name: "Estoque", icon: Package },
    { id: "financial", name: "Financeiro", icon: DollarSign },
    { id: "reports", name: "Relatórios", icon: BarChart3 },
    { id: "contracts", name: "Contratos", icon: FileSignature },
    { id: "financing", name: "Financiamentos", icon: CreditCard },
    { id: "ads", name: "Anúncios", icon: Megaphone },
  ];

  const additionalModules = [
    { id: "multibank", name: "MultiBanco", icon: Building2, badge: "Adicional" },
    { id: "services", name: "NF Serviços", icon: Wrench, badge: "Adicional" },
    { id: "renave", name: "Integração Renave", icon: Shield, badge: "Adicional" },
    { id: "crm", name: "CRM / Leads", icon: Smartphone, badge: "Adicional" },
    { id: "crlv", name: "Emissão CRLV-e", icon: FileCheck, badge: "Adicional" },
    { id: "laudos", name: "Laudos Cautelares", icon: ClipboardCheck, badge: "Adicional" },
  ];

  const quickStats = [
    { label: "Veículos em Estoque", value: "47", change: "+5", icon: Car, color: "from-blue-500 to-blue-600" },
    { label: "Vendas do Mês", value: "R$ 1.2M", change: "+12%", icon: TrendingUp, color: "from-emerald-500 to-emerald-600" },
    { label: "Clientes Ativos", value: "328", change: "+18", icon: Users, color: "from-purple-500 to-purple-600" },
    { label: "NFs Emitidas", value: "89", change: "+23", icon: FileText, color: "from-orange-500 to-orange-600" },
  ];

  const recentActivities = [
    { type: "sale", title: "Venda Finalizada - Honda Civic 2023", time: "Há 15 min", status: "success" },
    { type: "invoice", title: "NF-e 12345 Emitida", time: "Há 1 hora", status: "success" },
    { type: "stock", title: "Novo Veículo Cadastrado - Toyota Corolla", time: "Há 2 horas", status: "info" },
    { type: "payment", title: "Pagamento Recebido - R$ 85.000", time: "Há 3 horas", status: "success" },
    { type: "contract", title: "Contrato Assinado Eletronicamente", time: "Há 4 horas", status: "success" },
  ];

  const features = [
    { icon: Upload, text: "Importação XML" },
    { icon: Download, text: "Exportação Contábil" },
    { icon: Calculator, text: "Cálculo Automático de Impostos" },
    { icon: Archive, text: "Arquivamento Digital" },
    { icon: MessageSquare, text: "Suporte Chat & WhatsApp" },
    { icon: Globe, text: "Site Profissional Incluído" },
  ];

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-72" : "w-0"
        } bg-gradient-to-b from-slate-900 to-slate-800 text-white transition-all duration-300 overflow-hidden flex flex-col`}
      >
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Car className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">FEDDERAL</h1>
              <p className="text-xs text-slate-400">Sistema de Gestão Automotiva</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          <div className="mb-4">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-3">
              Módulos Principais
            </p>
            {mainModules.map((module) => {
              const Icon = module.icon;
              return (
                <button
                  key={module.id}
                  onClick={() => setActiveModule(module.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                    activeModule === module.id
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg shadow-blue-500/30"
                      : "hover:bg-slate-700/50"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{module.name}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-700">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-3">
              Módulos Adicionais
            </p>
            {additionalModules.map((module) => {
              const Icon = module.icon;
              return (
                <button
                  key={module.id}
                  onClick={() => setActiveModule(module.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                    activeModule === module.id
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg shadow-blue-500/30"
                      : "hover:bg-slate-700/50"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm font-medium flex-1 text-left">{module.name}</span>
                  <span className="text-[10px] bg-amber-500 text-white px-2 py-0.5 rounded-full font-semibold">
                    {module.badge}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        <div className="p-4 border-t border-slate-700">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-700/50 transition-all">
            <Settings className="w-5 h-5" />
            <span className="text-sm font-medium">Configurações</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar veículos, clientes, notas fiscais..."
                  className="pl-10 pr-4 py-2 w-96 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="flex items-center gap-3 pl-4 border-l border-gray-200 dark:border-gray-700">
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">Admin Master</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Usuário Ilimitado</p>
                </div>
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                  AM
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {quickStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center shadow-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 px-2 py-1 rounded-full">
                      {stat.change}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Activities */}
            <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">Atividades Recentes</h2>
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">Ver todas</button>
              </div>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        activity.status === "success"
                          ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600"
                          : "bg-blue-100 dark:bg-blue-900/30 text-blue-600"
                      }`}
                    >
                      {activity.type === "sale" && <ShoppingCart className="w-5 h-5" />}
                      {activity.type === "invoice" && <FileText className="w-5 h-5" />}
                      {activity.type === "stock" && <Package className="w-5 h-5" />}
                      {activity.type === "payment" && <DollarSign className="w-5 h-5" />}
                      {activity.type === "contract" && <FileSignature className="w-5 h-5" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.title}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Features Panel */}
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl shadow-lg p-6 text-white">
              <h2 className="text-lg font-bold mb-6">Recursos Disponíveis</h2>
              <div className="space-y-4">
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div key={index} className="flex items-center gap-3 p-3 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors">
                      <Icon className="w-5 h-5" />
                      <span className="text-sm font-medium">{feature.text}</span>
                    </div>
                  );
                })}
              </div>
              <button className="w-full mt-6 bg-white text-blue-600 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
                <Plus className="w-5 h-5" />
                Adicionar Módulo
              </button>
            </div>
          </div>

          {/* Tax & Compliance Info */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Calculator className="w-6 h-6 text-blue-600" />
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Impostos & Regime</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <span className="text-sm text-gray-600 dark:text-gray-300">Regime Atual</span>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">Simples Nacional</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <span className="text-sm text-gray-600 dark:text-gray-300">Cálculo Automático</span>
                  <span className="text-sm font-semibold text-emerald-600">Ativo</span>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <div className="flex items-center gap-3 mb-4">
                <MessageSquare className="w-6 h-6 text-purple-600" />
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Suporte & Treinamento</h3>
              </div>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-between p-3 bg-gradient-to-r from-emerald-50 to-emerald-100 dark:from-emerald-900/30 dark:to-emerald-800/30 rounded-lg hover:shadow-md transition-all">
                  <span className="text-sm font-medium text-emerald-700 dark:text-emerald-300">Chat Online</span>
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                </button>
                <button className="w-full flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 rounded-lg hover:shadow-md transition-all">
                  <span className="text-sm font-medium text-blue-700 dark:text-blue-300">WhatsApp</span>
                  <Smartphone className="w-4 h-4 text-blue-600" />
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
