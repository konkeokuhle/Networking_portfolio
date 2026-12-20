

import { Link } from "react-router-dom";

const labs = [
  {
    name: "Office Structured Cabling",
    category: "Physical Network Infrastructure",
    status: "Completed",
    route: "/labs/office-structured-cabling",
    description:
      "Designed and implemented an office structured cabling system using Cisco Packet Tracer. Installed a copper patch panel, connected office wall mounts, and established physical network connectivity between workstations, a printer, and the central wiring closet.",
    technologies: [
      "Structured Cabling",
      "Copper Patch Panel",
      "Wall Mounts",
      "Ethernet",
      "DHCP",
      "Physical Mode",
    ],
  },
  {
    name: "Enterprise Wireless Connectivity",
    category: "Wireless Networking",
    status: "Completed",
    route: "/labs/wireless-connectivity",
    description:
      "Implemented wireless connectivity in a simulated office environment using Cisco Packet Tracer. Connected a laptop to a secured employee WLAN, paired Bluetooth devices, and configured smartphone-to-laptop cellular tethering.",
    technologies: [
      "WLAN",
      "SSID",
      "WPA2-PSK",
      "Bluetooth",
      "Cellular Networking",
      "IP Addressing",
      "Cisco Packet Tracer",
    ],
  },
];

function Labs() {
  return (
    <section
      id="projects"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <p className="text-blue-400 text-sm font-semibold tracking-[4px] uppercase">
            Network Engineering
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Practical Projects
          </h2>

          <p className="text-slate-400 max-w-3xl mt-5">
            Documenting practical network infrastructure,
            wireless connectivity, implementation, and
            troubleshooting projects using Cisco technologies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {labs.map((lab) => (
            <div
              key={lab.name}
              className="group bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-blue-500 transition"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs uppercase tracking-wider text-slate-500">
                  {lab.category}
                </span>

                <span className="text-xs font-semibold text-green-400">
                  ● {lab.status}
                </span>
              </div>

              <h3 className="text-2xl font-bold mt-6 group-hover:text-blue-400 transition">
                {lab.name}
              </h3>

              <p className="text-slate-400 mt-4 leading-7">
                {lab.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                {lab.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="px-3 py-1 text-xs rounded-full bg-slate-800 text-slate-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <Link
                to={lab.route}
                className="mt-7 inline-block text-sm text-blue-400 hover:text-blue-300 font-semibold"
              >
                View Project →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Labs;
