
import networkingBasics from "../../assets/certifications/networking-basics.png";
import networkAddressing from "../../assets/certifications/network-addressing-trouleshooting.png";

const certifications = [
  {
    name: "Networking Basics",
    provider: "Cisco Networking Academy",
    category: "Networking",
    status: "Completed",
    image: networkingBasics,
    description:
      "Introduced fundamental networking concepts, network devices, communication protocols, and basic troubleshooting.",
    skills: [
      "Networking Fundamentals",
      "Network Devices",
      "Protocols",
    ],
  },
  {
    name: "Network Addressing and Basic Troubleshooting",
    provider: "Cisco Networking Academy",
    category: "Networking",
    status: "Completed",
    image: networkAddressing,
    description:
      "Developed practical knowledge of IP addressing, subnetting, connectivity testing, and basic network troubleshooting.",
    skills: [
      "IPv4 Addressing",
      "Subnetting",
      "Troubleshooting",
    ],
  },
  {
    name: "Introduction to Cybersecurity",
    provider: "Cisco Networking Academy",
    category: "Cybersecurity",
    status: "Course Completed",
    description:
      "Completed introductory cybersecurity coursework covering cybersecurity concepts, common threats, and ways to protect digital systems.",
    skills: [
      "Cybersecurity Fundamentals",
      "Threat Awareness",
      "Security Best Practices",
    ],
  },
];

function Certifications() {
  return (
    <section
      id="certifications"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <p className="text-blue-400 text-sm font-semibold tracking-[4px] uppercase">
            Certifications & Credentials
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Cisco Credentials & Courses
          </h2>

          <p className="text-slate-400 max-w-3xl mt-5 leading-7">
            Cisco Networking Academy learning achievements supporting my
            development in networking, troubleshooting, and cybersecurity.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mb-10">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <p className="text-slate-500 text-xs uppercase tracking-widest">
              Completed Courses
            </p>
            <p className="text-4xl font-bold text-blue-400 mt-3">
              {certifications.length}
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <p className="text-slate-500 text-xs uppercase tracking-widest">
              Learning Provider
            </p>
            <p className="text-xl font-bold mt-3">
              Cisco Networking Academy
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <p className="text-slate-500 text-xs uppercase tracking-widest">
              Focus Areas
            </p>
            <p className="text-xl font-bold mt-3">
              Networking & Cybersecurity
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((certification) => (
            <div
              key={certification.name}
              className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-blue-500 transition"
            >
              {certification.image ? (
                <div className="bg-slate-950 p-4">
                  <img
                    src={certification.image}
                    alt={`${certification.name} certificate`}
                    className="w-full h-64 object-contain rounded-lg"
                  />
                </div>
              ) : (
                <div className="h-64 bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
                  <span className="text-blue-400 text-sm uppercase tracking-widest">
                    Cisco Networking Academy
                  </span>
                  <h3 className="text-2xl font-bold mt-4">
                    Introduction to Cybersecurity
                  </h3>
                  <p className="text-slate-500 text-sm mt-3">
                    Course completed
                  </p>
                </div>
              )}

              <div className="p-7">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs uppercase tracking-wider text-blue-400">
                    {certification.provider}
                  </span>

                  <span className="text-xs font-semibold text-green-400">
                    ● {certification.status}
                  </span>
                </div>

                <h3 className="text-2xl font-bold mt-6">
                  {certification.name}
                </h3>

                <p className="text-slate-500 text-sm mt-2">
                  {certification.category}
                </p>

                <p className="text-slate-400 mt-5 leading-7">
                  {certification.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-6">
                  {certification.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-xs rounded-full bg-slate-800 text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
