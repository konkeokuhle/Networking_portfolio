
import { Link } from "react-router-dom";

const screenshots = [
  {
    title: "Physical Office Workspace",
    image:
      "/projects/office-structured-cabling/screenshots/office-workspace.webp",
    description:
      "The completed physical workspace showing the office wall mounts, connected workstations, printer and structured cable routes.",
  },
  {
    title: "Wiring Closet and Equipment Rack",
    image:
      "/projects/office-structured-cabling/screenshots/equipment-rack.webp",
    description:
      "The equipment cabinet showing Patch Panel0, Office-SW1, network equipment and copper cabling.",
  },
];

function OfficeStructuredCabling() {
  return (
    <main className="min-h-screen bg-slate-950 text-white px-6 py-16">
      <div className="max-w-6xl mx-auto">

        <Link
          to="/"
          className="text-blue-400 hover:text-blue-300 text-sm"
        >
          ← Back to Portfolio
        </Link>

        <div className="mt-10">
          <p className="text-blue-400 uppercase tracking-[4px] text-sm font-semibold">
            Network Engineering / Physical Infrastructure
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-4">
            Office Structured Cabling
          </h1>

          <div className="flex flex-wrap gap-3 mt-6">
            <span className="text-green-400 text-sm font-semibold">
              ● Completed
            </span>
            <span className="text-slate-400 text-sm">
              Cisco Packet Tracer
            </span>
            <span className="text-slate-400 text-sm">
              Physical Workspace
            </span>
          </div>

          <p className="text-slate-400 text-lg leading-8 mt-8 max-w-4xl">
            Designed and implemented a realistic office structured
            cabling environment using Cisco Packet Tracer. The
            activity involved installing a copper patch panel in
            the wiring closet, connecting office wall mounts and
            establishing physical network connections between
            workstations, a printer and the central network
            infrastructure.
          </p>
        </div>

        {/* Project Overview */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold">
            Project Overview
          </h2>

          <p className="text-slate-400 leading-7 mt-4">
            The objective was to simulate the physical installation
            of an office network using structured cabling. A central
            patch panel was installed in the equipment cabinet and
            connected to wall mounts in the office. End devices
            were then connected through the wall mounts to the
            network infrastructure.
          </p>
        </section>

        {/* Implementation Evidence */}
        <section className="mt-14">
          <h2 className="text-2xl font-bold mb-6">
            Implementation Evidence
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {screenshots.map((item) => (
              <article
                key={item.title}
                className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-contain bg-slate-950"
                  loading="lazy"
                />

                <div className="p-6">
                  <h3 className="text-xl font-semibold">
                    {item.title}
                  </h3>

                  <p className="text-slate-400 text-sm leading-7 mt-3">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Packet Tracer Download */}
        <section className="mt-16 bg-slate-900 border border-blue-900/50 rounded-xl p-7">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-[3px]">
            Practical Project Files
          </p>

          <h2 className="text-2xl font-bold mt-3">
            Packet Tracer Activity
          </h2>

          <p className="text-slate-400 leading-7 mt-4 max-w-3xl">
            Download the original Cisco Packet Tracer activity
            file associated with this structured cabling project.
            The file provides an opportunity to inspect the
            practical activity in Packet Tracer.
          </p>

          <a
            href="/projects/office-structured-cabling/files/Create%20Realistic%20Structured%20Cabling%20in%20the%20Physical%20Workspace%20and%20Cabling%20Devices%20in%20a%20Rack%20(3).pka"
            download
            className="inline-flex items-center gap-3 mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg transition"
          >
            Download Packet Tracer File
            <span aria-hidden="true">↓</span>
          </a>

          <p className="text-slate-500 text-xs mt-4">
            File format: .pka | Requires Cisco Packet Tracer
          </p>
        </section>

        {/* Technologies and Skills */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold">
            Technologies and Skills
          </h2>

          <div className="flex flex-wrap gap-3 mt-6">
            {[
              "Cisco Packet Tracer",
              "Structured Cabling",
              "Copper Patch Panels",
              "Wall Mounts",
              "Copper Straight-Through",
              "Ethernet Connectivity",
              "DHCP",
              "Physical Network Design",
            ].map((skill) => (
              <span
                key={skill}
                className="bg-slate-800 text-slate-300 px-4 py-2 rounded-full text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Testing and Verification */}
        <section className="mt-16 bg-slate-900 border border-slate-800 rounded-xl p-7">
          <h2 className="text-2xl font-bold">
            Testing and Verification
          </h2>

          <ul className="text-slate-400 leading-8 mt-5 list-disc pl-6">
            <li>Completed the structured cabling installation activity.</li>
            <li>Connected the patch panel to the office switch.</li>
            <li>Connected office devices through the wall mounts.</li>
            <li>Verified automatic IP addressing through DHCP.</li>
            <li>Tested access to the internal office web server at office.srv.</li>
          </ul>

          <p className="text-slate-500 text-sm mt-5">
            Packet Tracer activity completion displayed: 100%.
          </p>
        </section>

        {/* Learning Outcomes */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold">
            Learning Outcomes
          </h2>

          <p className="text-slate-400 leading-8 mt-4">
            This project strengthened my understanding of
            structured cabling, physical network infrastructure,
            patch panel connections, wall-mounted network outlets
            and the relationship between physical connectivity
            and network services.
          </p>
        </section>

        <div className="mt-16 border-t border-slate-800 pt-8">
          <Link
            to="/"
            className="text-blue-400 hover:text-blue-300 font-semibold"
          >
            ← Return to all projects
          </Link>
        </div>

      </div>
    </main>
  );
}

export default OfficeStructuredCabling;

