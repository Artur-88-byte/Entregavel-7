import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
export default function NotFound() {
 return <section className="container-page py-24 text-center"><p className="text-6xl font-black text-brand-500">404</p><h1 className="mt-4 text-3xl font-bold">Página não encontrada</h1><p className="my-4 text-slate-600 dark:text-slate-300">O endereço acessado não existe.</p><Link to="/"><Button>Voltar ao início</Button></Link></section>
}