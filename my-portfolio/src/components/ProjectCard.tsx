import { useState } from 'react';
import type { Project } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

// Fallback image mapping
const fallbackImages: Record<string, string> = {
  'pedagojikuyku.com': '/pedagojikuyku-ss.webp',
  'nevzatyildirim.com': '/nevzatyildirim-ss.webp',
  'gender gap in technology analysis': '/gendergapintech-v2.webp',
  'global email database analysis': '/globalemail-v2.webp',
  'global vision 2000': '/globalvision2000-ss.webp',
  'crown conference platform': '/crown-ss.webp',
  'crown e-commerce': '/crown-ss.webp',
  'old boutique': '/oldbutik-ss.webp',
  'Gender Gap in Technology Analysis': '/gendergapintech-v2.webp',
  'Global Email Database Analysis': '/globalemail-v2.webp',
  'Global Vision 2000': '/globalvision2000-ss.webp',
  'Crown Conference Platform': '/crown-ss.webp',
  'Crown E-Commerce': '/crown-ss.webp',
  'Old Boutique': '/oldbutik-ss.webp',
  'credit card fraud & customer segmentation analysis': '/fraud-rate-by-hour.webp',
  'kredi kartı dolandırıcılık ve müşteri segmentasyonu analizi': '/fraud-rate-by-hour.webp',
  'Credit Card Fraud & Customer Segmentation Analysis': '/fraud-rate-by-hour.webp',
};

export interface ProjectCardProps {
  project?: Project;
  title?: string;
  desc?: string;
  image?: string;
  image2?: string;
  url?: string;
  date?: string;
  index?: number;
}

export function ProjectCard({
  project,
  title: propTitle,
  desc: propDesc,
  image: propImage,
  image2: propImage2,
  url: propUrl,
  date: propDate,
  index = 0,
}: ProjectCardProps) {
  const { lang } = useLanguage();
  const tWorks = translations[lang].works;
  const [isExpanded, setIsExpanded] = useState(false);

  const title = propTitle || project?.title || '';
  const desc = propDesc || project?.desc || '';
  const date = propDate || project?.date;
  const image2 = propImage2 || project?.image2;
  const url = propUrl || project?.url;
  const isCaseStudy = !url || url.endsWith('.html') && url.startsWith('/') || url.includes('github.com');

  const image =
    propImage ||
    project?.image ||
    fallbackImages[title] ||
    '/pedagojikuyku-ss.webp';

  return (
    <div
      id={`project-card-${index}`}
      className={`group relative flex w-full flex-col overflow-hidden rounded-[2rem] bg-transparent shadow-xl transition-all duration-300 hover:-translate-y-1.5 isolate ${
        isExpanded ? 'min-h-[480px]' : 'h-[480px]'
      }`}
    >
      {/* ── TOP: Image Section (Clean rounded top with zero dark bleed) ── */}
      <div className="relative h-48 sm:h-52 w-full shrink-0 overflow-hidden rounded-t-[2rem] bg-transparent">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {image2 && (
          <img
            src={image2}
            alt={`${title} preview 2`}
            className="absolute inset-0 h-full w-full object-cover object-top opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none"
          />
        )}
      </div>

      {/* ── BOTTOM: Dark Content Body ── */}
      <div className="flex flex-1 flex-col justify-between p-6 bg-zinc-950 rounded-b-[2rem] border-x border-b border-white/10">
        <div className="flex flex-col gap-2.5">
          {/* Title & Date Row */}
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white lowercase">
              {title}
            </h3>
            {date && (
              <span className="shrink-0 font-mono text-xs text-zinc-300">
                {date}
              </span>
            )}
          </div>

          {/* Description with Uniform 3-Line Clamp & Click-to-Expand */}
          <p
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded((prev) => !prev);
            }}
            aria-expanded={isExpanded}
            className={`cursor-pointer text-xs sm:text-sm leading-relaxed text-zinc-400 transition-colors duration-200 hover:text-zinc-300 ${
              isExpanded ? '' : 'line-clamp-3'
            }`}
          >
            {desc}
          </p>
        </div>

        {/* ── ACTION BUTTON: Pinned to Bottom ── */}
        <div className="mt-4 pt-2">
          <a
            href={url || '#contact'}
            target={url ? '_blank' : undefined}
            rel={url ? 'noopener noreferrer' : undefined}
            className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded-full bg-white py-2.5 text-xs sm:text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
            aria-label={
              isCaseStudy
                ? `Case study and details for ${title}`
                : `Visit live site for ${title}`
            }
          >
            {isCaseStudy ? (
              <>
                <span className="font-mono text-xs text-zinc-500">&lt;/&gt;</span>
                <span>{tWorks.caseStudy.replace('</> ', '')}</span>
              </>
            ) : (
              <>
                <span>{tWorks.visitLive.replace(' ↗', '')}</span>
                <span>↗</span>
              </>
            )}
          </a>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
