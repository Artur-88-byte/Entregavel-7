import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import { usePosts } from '../hooks/usePosts.js'
export default function Home() {
  const { posts, loading, error } = usePosts(3)
  return <>
    <section className="container-page grid gap-10 py-20 md:grid-cols-[1.3fr_.7fr] md:items-center md:py-28">
      <div><p className="mb-4 text-sm font-bold uppercase tracking-[.25em] text-brand-600 dark:text-brand-400">Olá, mundo! Eu sou</p><h1 className="text-4xl font-black leading-tight tracking-tight text-slate-950 dark:text-white sm:text-6xl">Artur Rodrigues<span className="text-brand-500">.</span></h1><p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">Estudante de desenvolvimento web, construindo interfaces e aprendendo novas tecnologias com criatividade e dedicação.</p><div className="mt-8 flex flex-wrap gap-3"><Link to="/projetos"><Button>Ver projetos</Button></Link><Link to="/contato"><Button variant="secondary">Entrar em contato</Button></Link></div></div>
      <div className="surface flex min-h-64 items-center justify-center bg-gradient-to-br from-brand-500/10 to-indigo-500/10 p-8 text-center"><div><div className="mx-auto mb-4 flex h-28 w-28 items-center justify-center rounded-full bg-brand-500 text-5xl font-black text-white">AR</div><p className="font-semibold">Desenvolvedor em formação</p><p className="mt-1 text-sm text-slate-500">Aprender · Criar · Evoluir</p></div></div>
    </section>
    <section className="bg-white py-14 dark:bg-slate-900/50"><div className="container-page"><p className="text-xs font-bold uppercase tracking-[.2em] text-brand-600 dark:text-brand-400">Tecnologias</p><h2 className="mt-2 text-3xl font-black">O que estou estudando</h2><div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{['HTML e CSS','JavaScript','React','Python'].map(skill => <Card key={skill} title={skill} description="Estudo e prática por meio de projetos." />)}</div></div></section>
    <section className="container-page py-14"><p className="text-xs font-bold uppercase tracking-[.2em] text-brand-600 dark:text-brand-400">Integração de API</p><h2 className="mt-2 text-3xl font-black">Dados carregados</h2>{loading&&<p className="mt-6 text-slate-500">Carregando publicações...</p>}{error&&<p role="alert" className="mt-6 text-red-500">{error}</p>}{!loading&&!error&&<div className="mt-6 grid gap-4 md:grid-cols-3">{posts.map(post=><Card key={post.id} eyebrow={`Publicação #${post.id}`} title={post.title} description={post.body} />)}</div>}</section>
  </>
}