'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LogoIcon,
  DashboardIcon,
  UsersIcon,
  CalendarIcon,
  DocumentIcon,
  ClipboardIcon,
  CurrencyIcon,
  BoxIcon,
  HeartIcon,
  ChartIcon,
  SettingsIcon,
  LogoutIcon,
} from '@/components/icons';

const navigation = [
  { name: 'Dashboard', href: '/', icon: DashboardIcon },
  { name: 'Recepção', href: '/recepcao', icon: UsersIcon },
  { name: 'Agendamento', href: '/agendamento', icon: CalendarIcon },
  { name: 'Prontuário', href: '/prontuario', icon: ClipboardIcon },
  { name: 'Faturamento', href: '/faturamento', icon: DocumentIcon },
  { name: 'Financeiro', href: '/financeiro', icon: CurrencyIcon },
  { name: 'Estoque', href: '/estoque', icon: BoxIcon },
  { name: 'SUS', href: '/sus', icon: HeartIcon },
  { name: 'Relatórios', href: '/relatorios', icon: ChartIcon },
  { name: 'Configurações', href: '/configuracoes', icon: SettingsIcon },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-dark-900 text-white flex flex-col z-50">
      {/* Logo */}
      <div className="p-6 border-b border-dark-700">
        <Link href="/" className="flex items-center gap-3">
          <LogoIcon className="w-10 h-10" />
          <div>
            <span className="text-lg font-bold">
              Saúde<span className="text-secondary-400">Gestão</span>
            </span>
            <p className="text-xs text-dark-400">Sistema de Gestão</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = pathname === item.href ||
            (item.href !== '/' && pathname.startsWith(item.href));
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-gradient-primary text-white'
                  : 'text-dark-300 hover:bg-dark-800 hover:text-white'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-dark-700">
        <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-dark-300 hover:bg-dark-800 hover:text-white transition-colors w-full">
          <LogoutIcon className="w-5 h-5" />
          Sair
        </button>
      </div>
    </aside>
  );
}
