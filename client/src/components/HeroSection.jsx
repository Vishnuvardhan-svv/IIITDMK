import { images, siteConfig } from "../data/content.js";
export default function HeroSection() {
    return (<section id="hero" className="relative min-h-[620px] h-[86vh] overflow-hidden bg-slate-900">
      <img src={images.hero} alt="IIITDM Kurnool campus" className="absolute inset-0 h-full w-full object-cover"/>
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-blue-950/70 to-blue-900/25"/>
      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto w-full max-w-7xl px-4 py-20">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-blue-100">{siteConfig.established}</p>
          <h1 className="mb-6 max-w-4xl font-heading text-5xl font-bold leading-tight text-white md:text-7xl">Welcome to <span className="text-sky-200">IIITDM Kurnool</span></h1>
          <p className="mb-4 max-w-2xl text-lg leading-relaxed text-blue-50 md:text-xl">{siteConfig.tagline}. An autonomous Centrally Funded Technical Institution under the Ministry of Education, Government of India.</p>
          <p className="mb-8 text-sm font-medium text-blue-100">{siteConfig.location}</p>
          <div className="flex flex-wrap gap-3">
            <a href="#courses" className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-950 transition hover:bg-blue-100">Explore programs</a>
            <a href="https://admissions.iiitk.ac.in/" target="_blank" rel="noreferrer" className="rounded-lg border border-white/70 px-6 py-3 font-semibold text-white transition hover:bg-white/10">Admissions portal</a>
          </div>
        </div>
      </div>
    </section>);
}
