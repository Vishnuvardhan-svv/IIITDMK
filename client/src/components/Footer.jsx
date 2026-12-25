import { GraduationCap, Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import { contactInfo } from "../data/content.js";
export default function Footer() {
    return (<footer className="bg-slate-950 py-14 text-white">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2"><GraduationCap className="h-7 w-7 text-sky-300"/><span className="font-heading text-xl font-bold">IIITDM Kurnool</span></div>
            <p className="text-sm leading-relaxed text-slate-300">An Institute of National Importance focused on engineering, design, manufacturing, research and practical learning.</p>
          </div>
          <div>
            <h4 className="mb-4 font-semibold">Explore</h4>
            <div className="space-y-2 text-sm text-slate-300">
              <a href="#about" className="block hover:text-sky-200">About the institute</a>
              <a href="#courses" className="block hover:text-sky-200">Programs</a>
              <a href="#mentors" className="block hover:text-sky-200">Departments</a>
              <a href="#campus" className="block hover:text-sky-200">Campus facilities</a>
              <a href="#placements" className="block hover:text-sky-200">Placement reports</a>
            </div>
          </div>
          <div>
            <h4 className="mb-4 font-semibold">Official links</h4>
            <div className="space-y-2 text-sm text-slate-300">
              <a href={contactInfo.website} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-sky-200">Institute website <ExternalLink className="h-3.5 w-3.5"/></a>
              <a href={contactInfo.admissionsUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-sky-200">Admissions portal <ExternalLink className="h-3.5 w-3.5"/></a>
              <a href="https://iiitk.ac.in/Fee-Structure/page" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-sky-200">Fee structure <ExternalLink className="h-3.5 w-3.5"/></a>
              <a href="https://scholarship.iiitk.ac.in/" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-sky-200">Scholarships <ExternalLink className="h-3.5 w-3.5"/></a>
            </div>
          </div>
          <div>
            <h4 className="mb-4 font-semibold">Institute office</h4>
            <div className="space-y-3 text-sm text-slate-300">
              <a href={`mailto:${contactInfo.email}`} className="flex items-start gap-2 hover:text-sky-200"><Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-sky-300"/>{contactInfo.email}</a>
              <a href="tel:+918518289114" className="flex items-start gap-2 hover:text-sky-200"><Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-sky-300"/>Office: {contactInfo.officePhone}</a>
              <a href="tel:+918518289121" className="flex items-start gap-2 hover:text-sky-200"><Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-sky-300"/>Admissions: {contactInfo.admissionsPhone}</a>
              <p className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-sky-300"/>{contactInfo.address}</p>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-slate-800 pt-5 text-center text-sm text-slate-400">IIITDM Kurnool · Kurnool, Andhra Pradesh</div>
      </div>
    </footer>);
}
