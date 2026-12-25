import { useEffect, useRef } from "react";
import { departmentsContent } from "../data/content.js";
import { Cpu, CircuitBoard, Cog, Atom } from "lucide-react";
const icons = [Cpu, CircuitBoard, Cog, Atom];
export default function MentorsSection({ onReachMentors }) {
    const sectionRef = useRef(null);
    const triggered = useRef(false);
    useEffect(() => {
        const handleScroll = () => {
            if (triggered.current || !sectionRef.current || !onReachMentors) return;
            const bounds = sectionRef.current.getBoundingClientRect();
            if (bounds.top < window.innerHeight && bounds.bottom > 0) {
                triggered.current = true;
                onReachMentors();
            }
        };
        window.addEventListener("scroll", handleScroll);
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, [onReachMentors]);
    return (<section id="mentors" ref={sectionRef} className="bg-cream py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-maroon">Academic departments</p>
          <h2 className="font-heading text-3xl font-bold text-slate-900 md:text-4xl">Departments and research areas</h2>
          <p className="mx-auto mt-4 max-w-3xl text-slate-600">Faculty profiles and current research projects are maintained on the official department pages.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {departmentsContent.map((department, index) => {
              const Icon = icons[index];
              return (<article key={department.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <div className="mb-5 inline-flex rounded-xl bg-blue-50 p-3 text-maroon"><Icon className="h-6 w-6"/></div>
                <h3 className="font-heading text-lg font-semibold text-slate-900">{department.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{department.focus}</p>
              </article>);
          })}
        </div>
      </div>
    </section>);
}
