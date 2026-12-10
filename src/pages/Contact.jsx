import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
export default function Contact() {
 function handleSubmit(event) {
  event.preventDefault()
  const form = new FormData(event.currentTarget)
  const subject = encodeURIComponent(`Contato pelo portfólio: ${form.get('name')}`)
  const body = encodeURIComponent(`Nome: ${form.get('name')}\nE-mail: ${form.get('email')}\nMensagem: ${form.get('message')}`)
  window.location.href = `mailto:seuemail@exemplo.com?subject=${subject}&body=${body}`
 }
 return <section className="container-page py-16 sm:py-24"><p className="text-xs font-bold uppercase tracking-[.2em] text-brand-600 dark:text-brand-400">Vamos conversar</p><h1 className="mt-3 text-4xl font-black">Contato</h1><div className="mt-8 max-w-2xl"><Card title="Envie uma mensagem" description="Preencha os campos. O formulário abrirá seu aplicativo de e-mail com a mensagem preparada."><form onSubmit={handleSubmit} className="mt-6 space-y-4"><label className="block text-sm font-medium">Nome<input required minLength="2" name="name" className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white" /></label><label className="block text-sm font-medium">E-mail<input required type="email" name="email" className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white" /></label><label className="block text-sm font-medium">Mensagem<textarea required minLength="10" name="message" rows="4" className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white" /></label><Button type="submit">Preparar e-mail</Button></form></Card></div></section>
}