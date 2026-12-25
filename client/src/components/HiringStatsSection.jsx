import { placementHighlights, contactInfo } from "../data/content.js";
import { TrendingUp, ExternalLink } from "lucide-react";
export default function HiringStatsSection() {
    return (<section id="placements" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-maroon">Career development</p>
          <h2 className="font-heading text-3xl font-bold text-slate-900 md:text-4xl">Published placement reports</h2>
          <p className="mx-auto mt-4 max-w-3xl text-slate-600">Figures below are year-specific and taken from the institute knowledge base. The 2025–26 cycle is ongoing; check the official page for updates.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {placementHighlights.map((report) => (<article key={report.year} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-blue-100 p-3 text-maroon"><TrendingUp className="h-6 w-6"/></div>
                <div><p className="text-sm font-medium text-slate-500">Academic year</p><h3 className="font-heading text-2xl font-bold text-slate-900">{report.year}</h3></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white p-4"><p className="text-sm text-slate-500">Average package</p><p className="mt-1 text-2xl font-bold text-maroon">{report.average}</p></div>
                <div className="rounded-xl bg-white p-4"><p className="text-sm text-slate-500">Highest listed</p><p className="mt-1 text-2xl font-bold text-maroon">{report.highest}</p></div>
              </div>
              {(report.placed || report.offers) && <p className="mt-4 text-sm font-medium text-slate-700">{report.placed} · {report.offers}</p>}
              {report.note && <p className="mt-4 text-sm leading-relaxed text-slate-500">{report.note}</p>}
              <h4 className="mb-2 mt-5 text-sm font-semibold text-slate-800">Examples from the published report</h4>
              <div className="flex flex-wrap gap-2">{report.employers.map((company) => <span key={company} className="rounded-full border border-blue-100 bg-white px-3 py-1.5 text-sm text-slate-700">{company}</span>)}</div>
            </article>))}
        </div>
        <div className="mt-8 text-center"><a href="https://iiitk.ac.in/Placement-Statistics/page" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-semibold text-maroon hover:underline">View official placement statistics <ExternalLink className="h-4 w-4"/></a></div>
      </div>
    </section>);
}
