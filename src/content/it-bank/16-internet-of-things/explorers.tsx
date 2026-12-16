"use client";

import { useState } from "react";

const layers = [
  ["Perception / sensing", "Sensors measure the physical world; actuators change it."],
  ["Network / gateway", "A network carries messages; a gateway can bridge device networks to IP."],
  ["Edge / fog", "Nearby compute filters, aggregates or acts on data with lower delay."],
  ["Application", "Services present data, alerts and controls to people or other systems."],
];

export function IoTLayerExplorer() {
  const [active, setActive] = useState(0);
  return <div className="space-y-4 rounded-xl border border-border p-4">
    <p role="img" aria-label="Physical process feeds perception, network and gateway, edge and fog, then application">Diagram: physical process → perception → network/gateway → edge/fog → application.</p>
    <ol className="space-y-2">{layers.map(([title, detail], index) => <li aria-current={active === index ? "step" : undefined} className={`rounded-lg border border-border p-3 ${active === index ? "font-semibold text-accent" : ""}`} key={title}><span>{index + 1}. {title}</span><span className="block text-sm text-muted">{detail}</span></li>)}</ol>
    <div className="flex flex-wrap gap-2"><button className="min-h-11 rounded-lg border border-border px-4" disabled={active === 0} onClick={() => setActive(active - 1)} type="button">Previous layer</button><button className="min-h-11 rounded-lg bg-accent px-4 text-white" disabled={active === layers.length - 1} onClick={() => setActive(active + 1)} type="button">Next layer</button></div>
    <p aria-live="polite">Layer {active + 1} of {layers.length}: {layers[active]?.[0]} — {layers[active]?.[1]}</p>
  </div>;
}

const flow = ["Sensor samples a physical condition", "Device encodes and sends a reading", "Gateway forwards it; edge filters or raises a local alert", "Cloud stores and analyzes selected data", "Application shows a dashboard or sends a command to an actuator"];

export function SensorCloudFlow() {
  const [active, setActive] = useState(0);
  return <div className="space-y-4 rounded-xl border border-border p-4">
    <p role="img" aria-label="Sensor to device network to gateway and edge processor to cloud to application and actuator">Diagram: sensor → network → gateway / edge → cloud → application → actuator.</p>
    <ol className="list-decimal space-y-2 pl-6">{flow.map((step, index) => <li aria-current={active === index ? "step" : undefined} className={active === index ? "font-semibold text-accent" : ""} key={step}>{step}</li>)}</ol>
    <div className="flex flex-wrap gap-2"><button className="min-h-11 rounded-lg border border-border px-4" disabled={active === 0} onClick={() => setActive(active - 1)} type="button">Previous step</button><button className="min-h-11 rounded-lg bg-accent px-4 text-white" disabled={active === flow.length - 1} onClick={() => setActive(active + 1)} type="button">Next step</button></div>
    <p aria-live="polite">Step {active + 1} of {flow.length}: {flow[active]}</p>
  </div>;
}
