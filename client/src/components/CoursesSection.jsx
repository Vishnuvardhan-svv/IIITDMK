import { coursesContent, contactInfo } from "../data/content.js";
import { BookOpen, ExternalLink } from "lucide-react";
const ProgramList = ({ title, items }) => (<section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
    <h3 className="mb-4 font-heading text-xl font-semibold text-slate-900">{title}</h3>
    <ul className="space-y-3">
      {items.map((item) => (<li key={typeof item === "string" ? item : item.name} className="flex gap-3 text-slate-700">
          <BookOpen className="mt-0.5 h-5 w-5 flex-shrink-0 text-maroon"/>
          <span>{typeof item === "string" ? item : <>{item.name}<span className="ml-2 text-sm text-slate-500">{item.duration}</span>{item.note && <span className="block text-sm text-slate-500">{item.note}</span>}</>}</span>
        </li>))}
    </ul>
  </section>);
export default function CoursesSection() {
    return (<section id="courses" className="bg-cream py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-maroon">Programs and research</p>
          <h2 className="font-heading text-3xl font-bold text-slate-900 md:text-4xl">Study at IIITDM Kurnool</h2>
          <p className="mx-auto mt-4 max-w-3xl text-slate-600">Program availability, intake and eligibility can change by admission year. Confirm current details in the official admissions brochure.</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          <ProgramList title="B.Tech · four years" items={coursesContent.btech}/>
          <ProgramList title="B.Tech–M.Tech dual degree · five years" items={coursesContent.dualDegree}/>
          <ProgramList title="M.Tech areas" items={coursesContent.mtech}/>
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="mb-3 font-heading text-xl font-semibold text-slate-900">Ph.D. programs</h3>
            <p className="leading-relaxed text-slate-700">{coursesContent.phd}</p>
            <a href={contactInfo.admissionsUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 font-semibold text-maroon hover:underline">View admissions portal <ExternalLink className="h-4 w-4"/></a>
          </section>
        </div>
        <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-6">
          <h3 className="font-heading text-xl font-semibold text-slate-900">Admissions and fees</h3>
          <div className="mt-3 grid gap-3 text-sm leading-relaxed text-slate-700 md:grid-cols-3">
            <p><strong>B.Tech:</strong> JEE Main followed by JoSAA and/or CSAB counselling, subject to current eligibility and seat rules.</p>
            <p><strong>M.Tech:</strong> CCMT for eligible GATE candidates and/or institute-specific notices, depending on the program.</p>
            <p><strong>2026–27 B.Tech tuition:</strong> ₹95,000 per semester for Open/OBC; full tuition waiver is stated for SC/ST/PwD students. Check the official circular for total fees.</p>
          </div>
          <a href="https://iiitk.ac.in/Fee-Structure/page" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 font-semibold text-maroon hover:underline">Current fee circular and details <ExternalLink className="h-4 w-4"/></a>
        </div>
      </div>
    </section>);
}
