import { NavLink } from 'react-router-dom'
import { useTheme } from '../contexts/ThemeContext.jsx'
const links = [{to:'/',label:'Início'},{to:'/sobre',label:'Sobre'},{to:'/projetos',label:'Projetos'},{to:'/contato',label:'Contato'}]
export default function Header() {
  const { theme, toggleTheme } = useTheme()
  return <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
    <div className="container-page flex min-h-16 flex-wrap items-center justify-between gap-3 py-3">
      <NavLink to="/" className="text-lg font-black text-slate-900 dark:text-white">Meu<span className="text-brand-500">Portfólio.</span></NavLink>
      <nav aria-label="Menu principal" className="flex flex-wrap items-center gap-1 sm:gap-2">
        {links.map(link => <NavLink key={link.to} to={link.to} end={link.to==='/'} className={({isActive}) => `rounded-lg px-3 py-2 text-sm font-medium ${isActive?'bg-brand-500/10 text-brand-600 dark:text-brand-400':'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}>{link.label}</NavLink>)}
        <button onClick={toggleTheme} type="button" aria-label="Alternar tema" className="ml-1 rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700">{theme==='dark'?'☀️ Claro':'🌙 Escuro'}</button>
      </nav>
    </div>
  </header>
}