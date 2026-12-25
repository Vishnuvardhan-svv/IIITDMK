import { GraduationCap, Mail, Phone, MapPin } from "lucide-react";
import { aboutContent, images, contactInfo } from "../data/content.js";
export default function AboutSection() {
    return (<section id="about" className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:grid-cols-2">
        <div className="relative">
          <img src={images.collegeOutdoor} alt="IIITDM Kurnool campus" className="h-80 w-full rounded-2xl object-cover shadow-lg"/>
          <div className="absolute -bottom-6 -right-5 hidden rounded-2xl border border-blue-100 bg-white p-5 shadow-xl md:block">
            <GraduationCap className="mb-2 h-8 w-8 text-maroon"/><p className="max-w-40 text-sm font-semibold text-slate-800">An Institute of National Importance</p>
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-maroon">{aboutContent.subtitle}</p>
          <h2 className="mb-6 font-heading text-3xl font-bold text-slate-900 md:text-4xl">{aboutContent.title}</h2>
          <p className="mb-8 leading-relaxed text-slate-600">{aboutContent.description}</p>
          <div className="grid grid-cols-2 gap-3">
            {aboutContent.highlights.map((item) => (<div key={item.label} className="rounded-xl border border-blue-100 bg-blue-50/70 p-4">
                <p className="text-xl font-bold text-maroon md:text-2xl">{item.value}</p><p className="mt-1 text-sm text-slate-600">{item.label}</p>
              </div>))}
          </div>
          <div className="mt-6 space-y-2 text-sm text-slate-600">
            <p className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-maroon"/>{contactInfo.address}</p>
            <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-maroon"/><a href="tel:+918518289114" className="hover:text-maroon">Office {contactInfo.officePhone}</a><span className="text-slate-300">|</span><a href="tel:+918518289121" className="hover:text-maroon">Admissions {contactInfo.admissionsPhone}</a></p>
            <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-maroon"/>{contactInfo.email}</p>
          </div>
        </div>
      </div>
    </section>);
}
