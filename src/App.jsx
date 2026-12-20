import { Routes, Route } from "react-router-dom";
import WirelessConnectivity from "./pages/WirelessConnectivity";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import Skills from "./components/sections/Skills";
import Labs from "./components/sections/Labs";
import DHCPDetails from "./pages/DHCPDetails";
import LabDetails from "./pages/LabDetails";
import ACLDetails from "./pages/ACLDetails";
import IPv4SubnettingDetails from "./pages/IPV4SubnettingDetails";
import IPv6AddressingDetails from "./pages/IPV6AddressingDetails";
import Certifications from "./components/sections/Certifications";
import MachineLearning from "./components/sections/MachineLearning";
import OfficeStructuredCabling from "./pages/OfficeStructuredCabling";
function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Skills />
      <MachineLearning />
      <Labs />
      <Certifications />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route
  path="/labs/dhcp-network"
  element={<DHCPDetails />}
/>
<Route
  path="/labs/wireless-connectivity"
  element={<WirelessConnectivity />}
/>
<Route
  path="/labs/ipv4-subnetting"
  element={<IPv4SubnettingDetails />}
/>
      <Route path="/" element={<Home />} />
      <Route path="/labs/vlan-routing" element={<LabDetails />} />
      <Route path="/labs/acl-security" element={<ACLDetails />} />
      <Route
  path="/labs/ipv6-addressing"
  element={<IPv6AddressingDetails />}
/>
<Route
  path="/labs/office-structured-cabling"
  element={<OfficeStructuredCabling />}
/>
    </Routes>
  );
}

export default App;