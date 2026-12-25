import { eventsGallery } from "../data/content.js";
const EventsGallery = () => (<section className="bg-white py-20">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-maroon">Life at IIITDM Kurnool</p>
        <h2 className="font-heading text-3xl font-bold text-slate-900 lg:text-4xl">Events and student activities</h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600">Examples documented by the institute. Event schedules and activities vary by year.</p>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {eventsGallery.map((item) => (<div key={item.title} className="group relative aspect-square overflow-hidden rounded-xl border border-slate-200">
            <img src={item.image} alt={item.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"/>
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-slate-950/80 via-transparent to-transparent p-4"><p className="text-sm font-semibold text-white">{item.title}</p></div>
          </div>))}
      </div>
    </div>
  </section>);
export default EventsGallery;
