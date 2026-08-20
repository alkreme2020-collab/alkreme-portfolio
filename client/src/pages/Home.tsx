/**
 * Design: "Developer's Ledger" — warm editorial paper, ink-navy type, and #16877D verdigris markers.
 * The page uses an asymmetric dossier layout with a narrow context rail and an expansive work record.
 */
import { ArrowDownRight, ArrowUpRight, Code2, FolderGit2, Github, Layers3, MoveUpRight } from "lucide-react";

const fromAsset = (filename: string, manuscriptUrl: string) =>
  import.meta.env.VITE_GITHUB_PAGES === "true"
    ? `${import.meta.env.BASE_URL}assets/${filename}`
    : manuscriptUrl;

const visualAssets = {
  hero: fromAsset("alkreme-hero-workbench.jpg", "/manus-storage/alkreme-hero-workbench_308df029.jpg"),
  bot: fromAsset("alkreme-project-bot.jpg", "/manus-storage/alkreme-project-bot_fef2d2a4.jpg"),
  architecture: fromAsset("alkreme-project-architecture.jpg", "/manus-storage/alkreme-project-architecture_469c5347.jpg"),
  seal: fromAsset("alkreme-seal-logo.png", "/manus-storage/alkreme-seal-logo_2fdbaf3b.png"),
};

const projects = [
  {
    number: "01",
    title: "WhatsApp Bot Project",
    label: "JavaScript · Automation",
    description: "مشروع أتمتة للمراسلة؛ تُظهر بنيته تركيزًا على تنظيم الأوامر وإدارة الجلسات بشكل واضح وقابل للتوسّع.",
    url: "https://github.com/alkreme2020-collab/whatsapp-bot-project",
    image: visualAssets.bot,
    imageAlt: "تكوين تحريري مجرد لمشروع أتمتة رسائل",
    featured: true,
  },
  {
    number: "02",
    title: "bot2026",
    label: "JavaScript · Bot Systems",
    description: "مساحة عمل لبناء أدوات بوت عملية، مع بنية مشروع تُبقي طبقات المنطق قابلة للفهم والتطوير.",
    url: "https://github.com/alkreme2020-collab/bot2026",
    image: visualAssets.architecture,
    imageAlt: "طبقات أكريليك تمثل بنية نظام برمجي",
    featured: true,
  },
  {
    number: "03",
    title: "archiv",
    label: "TypeScript · Archive",
    description: "تجربة TypeScript محفوظة كسجل مشروع مستقل؛ نقطة انطلاق لعمل أكثر تنظيمًا وقابلية للصيانة.",
    url: "https://github.com/alkreme2020-collab/archiv",
    image: "",
    imageAlt: "",
    featured: false,
  },
];

const details = [
  ["المجال", "Web · Automation"],
  ["المستودعات العامة", "06"],
  ["الأدوات الظاهرة", "JavaScript · TypeScript"],
  ["الحالة", "Available for the next build"],
];

export default function Home() {
  return (
    <div className="portfolio-shell" dir="rtl">
      <a className="skip-link" href="#work">تجاوز إلى المشاريع</a>

      <header className="site-header">
        <a className="brand-lockup" href="#top" aria-label="العودة إلى بداية موقع Alkreme">
          <img className="seal" src={visualAssets.seal} alt="" />
          <span className="brand-name">ALKREME</span>
        </a>
        <nav className="desktop-nav" aria-label="التنقل الرئيسي">
          <a href="#work">المشاريع</a>
          <a href="#profile">الملف</a>
          <a href="#contact">تواصل</a>
        </nav>
        <a className="header-github" href="https://github.com/alkreme2020-collab" target="_blank" rel="noreferrer">
          <Github size={16} strokeWidth={1.8} />
          <span>GitHub</span>
        </a>
      </header>

      <main id="top">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span /> سجل العمل / 2026</p>
            <h1 id="hero-title">أصمّم حلولًا<br /><em>تنجز المهمة.</em></h1>
            <p className="hero-summary">
              Portfolio للمطوّر <strong>Alkreme</strong> — مساحة مختصرة للأدوات والمشروعات التي تتحول من فكرة إلى نظام قابل للاستخدام.
            </p>
            <div className="hero-actions">
              <a className="ink-button" href="#work">استكشف المشاريع <ArrowDownRight size={18} /></a>
              <a className="text-link" href="https://github.com/alkreme2020-collab" target="_blank" rel="noreferrer">زيارة الملف على GitHub <ArrowUpRight size={15} /></a>
            </div>
          </div>

          <figure className="hero-art" aria-label="مساحة عمل برمجية بأسلوب تحريري">
            <img src={visualAssets.hero} alt="دفتر ومخططات تقنية على طاولة عمل" />
            <figcaption><span>ملاحظة 01</span><span>BUILD WITH INTENT</span></figcaption>
          </figure>
        </section>

        <section id="profile" className="ledger-section profile-section" aria-labelledby="profile-heading">
          <aside className="section-index" aria-hidden="true"><span>00</span><i /></aside>
          <div className="profile-copy">
            <p className="eyebrow"><span /> بطاقة الممارس</p>
            <h2 id="profile-heading">وضوح الفكرة.<br />دقّة التنفيذ.</h2>
            <p>
              أعمل على مشروعات ويب وأتمتة تُبقي المسار من المتطلب إلى النتيجة مفهومًا. الاهتمام هنا ليس بالضجيج البصري، بل ببنية عملية يمكن بناؤها وتشغيلها وتطويرها.
            </p>
          </div>
          <dl className="fact-list">
            {details.map(([term, description]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="work" className="ledger-section work-section" aria-labelledby="work-heading">
          <aside className="section-index" aria-hidden="true"><span>01</span><i /></aside>
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span /> المشاريع المحددة</p>
              <h2 id="work-heading">سجلّ البناء</h2>
            </div>
            <p>ثلاثة مسارات تُظهر العمل الجاري، بلغات وأهداف مختلفة.</p>
          </div>

          <div className="projects-stack">
            {projects.map((project) => (
              <article className={`project-record ${project.featured ? "with-art" : "record-only"}`} key={project.title}>
                <div className="project-meta">
                  <span className="project-number">{project.number}</span>
                  <span className="project-label">{project.label}</span>
                </div>
                <div className="project-main">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <a href={project.url} target="_blank" rel="noreferrer" className="project-link">
                    عرض المستودع <MoveUpRight size={17} />
                  </a>
                </div>
                {project.featured && (
                  <div className="project-art">
                    <img src={project.image} alt={project.imageAlt} loading="lazy" />
                  </div>
                )}
              </article>
            ))}
          </div>
          <a className="all-work-link" href="https://github.com/alkreme2020-collab?tab=repositories" target="_blank" rel="noreferrer">
            <FolderGit2 size={20} /> عرض جميع المستودعات <ArrowUpRight size={16} />
          </a>
        </section>

        <section className="ledger-section craft-section" aria-labelledby="craft-heading">
          <aside className="section-index" aria-hidden="true"><span>02</span><i /></aside>
          <div className="craft-grid">
            <div>
              <p className="eyebrow"><span /> ممارسات العمل</p>
              <h2 id="craft-heading">أدوات تخدم<br />الفكرة أولًا.</h2>
            </div>
            <div className="craft-notes">
              <div><Code2 size={21} /><h3>واجهات واضحة</h3><p>مسارات قصيرة، تفاصيل مقروءة، وتجربة تترك العمل يتحدث.</p></div>
              <div><Layers3 size={21} /><h3>نُظم قابلة للنمو</h3><p>بنية منطقية تفصل بين الأجزاء وتسهّل التحسين مع الوقت.</p></div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section" aria-labelledby="contact-heading">
          <p className="eyebrow"><span /> الخطوة التالية</p>
          <h2 id="contact-heading">هل لديك فكرة<br /><em>تستحق أن تُبنى؟</em></h2>
          <a className="contact-button" href="https://github.com/alkreme2020-collab" target="_blank" rel="noreferrer">
            <Github size={20} /> تواصل عبر GitHub <ArrowUpRight size={18} />
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <div><img className="seal footer-seal" src={visualAssets.seal} alt="" /><span>ALKREME / DEV PORTFOLIO</span></div>
        <span>© 2026 · Built as a working record</span>
      </footer>
    </div>
  );
}
