
import { Link } from "react-router-dom";

function WirelessConnectivity() {
  const technologies = [
    "Cisco Packet Tracer",
    "WLAN",
    "SSID",
    "WPA2-PSK",
    "Bluetooth",
    "Cellular Tethering",
    "IP Addressing",
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white px-6 py-16">
      <div className="max-w-6xl mx-auto">

        <Link
          to="/"
          className="text-blue-400 hover:text-blue-300 text-sm"
        >
          ← Back to Portfolio
        </Link>

        <header className="mt-10">
          <p className="text-blue-400 uppercase tracking-[4px] text-sm font-semibold">
            Network Engineering / Wireless Technologies
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-4">
            Enterprise Wireless Connectivity
          </h1>

          <p className="text-green-400 text-sm font-semibold mt-6">
            ● Completed
          </p>

          <p className="text-slate-400 text-lg leading-8 mt-8 max-w-4xl">
            Implemented and tested different wireless connectivity
            technologies in Cisco Packet Tracer Physical Mode.
            The project explored secured WLAN connectivity,
            Bluetooth device pairing and smartphone-based
            cellular tethering.
          </p>
        </header>

        <section className="mt-16">
          <h2 className="text-2xl font-bold">Project Objectives</h2>

          <ul className="list-disc pl-6 text-slate-400 leading-8 mt-5">
            <li>Connect a laptop to a secured office WLAN.</li>
            <li>Install and configure a wireless laptop module.</li>
            <li>Pair a tablet with a Bluetooth speaker.</li>
            <li>Connect a laptop to a smartphone through Bluetooth.</li>
            <li>Enable cellular tethering and verify IP addressing.</li>
            <li>Test access to the internal office website.</li>
          </ul>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-bold">Implementation</h2>

          <div className="grid md:grid-cols-3 gap-6 mt-6">
            {[
              {
                title: "Office WLAN",
                description:
                  "Installed a WPC300N wireless module and connected a laptop to the Employee SSID using WPA2-PSK authentication.",
              },
              {
                title: "Bluetooth Connectivity",
                description:
                  "Enabled Bluetooth on a tablet and speaker, discovered nearby devices and established a paired connection.",
              },
              {
                title: "Cellular Tethering",
                description:
                  "Enabled smartphone cellular tethering, paired the smartphone with a laptop and tested network connectivity.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="bg-slate-900 border border-slate-800 rounded-xl p-6"
              >
                <h3 className="text-xl font-semibold">
                  {item.title}
                </h3>

                <p className="text-slate-400 leading-7 mt-4">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-bold">
            Technologies and Skills
          </h2>

          <div className="flex flex-wrap gap-3 mt-6">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="bg-slate-800 text-slate-300 px-4 py-2 rounded-full text-sm"
              >
                {technology}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-16 bg-slate-900 border border-slate-800 rounded-xl p-7">
          <h2 className="text-2xl font-bold">
            Testing and Verification
          </h2>

          <ul className="list-disc pl-6 text-slate-400 leading-8 mt-5">
            <li>Verified laptop WLAN connectivity.</li>
            <li>Verified Bluetooth device pairing.</li>
            <li>Verified smartphone-to-laptop tethering.</li>
            <li>Checked IP addressing on connected devices.</li>
            <li>Tested access to office.srv.</li>
          </ul>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-bold">Learning Outcomes</h2>

          <p className="text-slate-400 leading-8 mt-4">
            This activity strengthened my understanding of
            wireless LAN connectivity, wireless authentication,
            Bluetooth communication and mobile network access.
            It also demonstrated how different wireless
            technologies can support connectivity in an
            office environment.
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

export default WirelessConnectivity;
