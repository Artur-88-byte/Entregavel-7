import Card from '../components/Card.jsx'
const projects = [
 {title:'Contador de Cliques',type:'JavaScript',description:'Aplicação simples para praticar eventos, atualização de interface e publicação com GitHub.'},
 {title:'Sistema em Python',type:'Python',description:'Exercícios de lógica, funções, orientação a objetos e organização de código.'},
 {title:'Portfólio React',type:'React',description:'Este projeto: navegação com React Router, componentes reutilizáveis, API e tema persistente.'},
]
export default function Projects() {
 return <section className="container-page py-16 sm:py-24"><p className="text-xs font-bold uppercase tracking-[.2em] text-brand-600 dark:text-brand-400">Meu trabalho</p><h1 className="mt-3 text-4xl font-black">Projetos</h1><p className="mt-4 max-w-2xl leading-7 text-slate-600 dark:text-slate-300">Alguns projetos e atividades que representam minha evolução nos estudos de programação.</p><div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{projects.map(project=><Card key={project.title} eyebrow={project.type} title={project.title} description={project.description} />)}</div></section>
}