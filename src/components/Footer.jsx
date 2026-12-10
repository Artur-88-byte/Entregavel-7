export default function Footer() {
  return <footer className="border-t border-slate-200 py-7 dark:border-slate-800"><div className="container-page flex flex-col justify-between gap-2 text-sm text-slate-500 sm:flex-row"><p>© {new Date().getFullYear()} Meu Portfólio. Desenvolvido com React.</p><p>React · React Router · Tailwind CSS</p></div></footer>
}