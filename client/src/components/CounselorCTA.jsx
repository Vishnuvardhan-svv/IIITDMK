import { images, contactInfo } from "../data/content.js";
import { PhoneCall } from "lucide-react";
export default function CounselorCTA() {
    return (<section className="relative py-20 overflow-hidden">
      <img src={images.moreStudents} alt="Students" className="absolute inset-0 w-full h-full object-cover"/>
      <div className="absolute inset-0 bg-maroon-dark/80"/>
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <p className="text-sky-200 font-semibold text-sm uppercase tracking-wider mb-3">
          Contact the IIITDM Kurnool Institute Office
        </p>
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-white leading-tight mb-4">
          Need Help Choosing <br className="hidden sm:block"/>
          The Right Program For You?
        </h2>
        <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
          Call the institute office for guidance on courses, admissions, fees, scholarships, and career paths.
        </p>
        <a href="tel:+918518289114" className="inline-flex items-center gap-2 bg-white text-maroon px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-100 hover:text-maroon-dark transition-colors duration-300 shadow-lg">
          <PhoneCall className="w-5 h-5"/>
          Call Institute Office: {contactInfo.officePhone}
        </a>
      </div>
    </section>);
}
