import type { Project } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

export function ProjectCard({ project }: { project: Project }) {
  const { lang } = useLanguage();
  const t = translations[lang].works;
  const { title, role, desc, image, image2, date, url } = project;
  const internal = url?.startsWith('/');
  let action = internal ? t.caseStudy : t.visitLive;
  if (url?.startsWith('https://github.com/')) {
    action = lang === 'en' ? 'View analysis on GitHub ↗' : 'Analizi GitHub’da incele ↗';
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-violet-950/40 bg-[#19151e] text-white shadow-sm">
      <div className="relative aspect-[16/10] overflow-hidden border-b-2 border-purple-500/70">
        <img src={image} loading="lazy" alt={title} className={`h-full w-full object-cover object-top ${title === 'Luma' ? 'scale-[1.85] origin-[50%_40%]' : ''}`} />
        {image2 && <img src={image2} loading="lazy" alt="" className="absolute inset-0 h-full w-full object-cover object-top opacity-0 transition-opacity group-hover:opacity-100" />}
      </div>
      <div className="flex flex-1 flex-col items-start p-6">
        <p className="text-xs font-medium text-purple-200">{role}</p>
        <h3 className="mt-2 text-xl font-semibold leading-tight">{title}</h3>
        <p className="mt-3 mb-4 text-sm leading-relaxed text-zinc-300">{desc}</p>
        {date && <small className="mb-3 text-zinc-400">{date}</small>}
        {url && <a href={url} target={internal ? undefined : '_blank'} rel={internal ? undefined : 'noopener noreferrer'} aria-label={action + ' · ' + title} className="mt-auto inline-flex min-h-[44px] items-center gap-2 rounded-full border border-purple-300/40 px-5 text-sm font-semibold text-purple-200 hover:bg-purple-200 hover:text-zinc-950">{action}</a>}
      </div>
    </article>
  );
}
