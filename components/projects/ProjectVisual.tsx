import StageFlow from "./StageFlow";
import UploadDemo from "./UploadDemo";
import InventoryMock from "./InventoryMock";
import VaultPanel from "./VaultPanel";
import PlaceholderPanel from "./PlaceholderPanel";
import MediCipherSuite, { EngineeringFootprint, EquivalenceGate } from "./MediCipherSuite";
import { CityOps, DataJourney, FieldApp, OpsDashboard, ReportBuilder, SmartArchitecture } from "./SmartSystem";
import { ariiPipeline, ariiRetrieval, cheeziousStages, medicipherStages, type CaseStudy } from "@/lib/case-studies";

export default function ProjectVisual({ study, name }: { study: CaseStudy; name: string }) {
  switch (study.viz) {
    case "pipeline":
      return (
        <div className="space-y-5">
          <StageFlow
            stages={ariiPipeline}
            title="Agent pipeline"
            caption="Select any stage to see its contract. Authorization happens before planning."
          />
          <StageFlow
            stages={ariiRetrieval}
            title="Hybrid retrieval chain"
            layout="vertical"
            caption="BM25 and vector search run in parallel, then fuse, rerank and expand."
            startIndex={3}
          />
        </div>
      );

    case "ingest":
      return (
        <div className="space-y-5">
          <UploadDemo />
          <EquivalenceGate />
          <MediCipherSuite />
          <StageFlow
            stages={medicipherStages}
            title="Processing contract"
            caption="Four named stages. Storage is the first milestone, not the finish line."
          />
          <EngineeringFootprint />
        </div>
      );

    case "city":
      return (
        <div className="space-y-5">
          <CityOps />
          <DataJourney />
          <FieldApp />
          <OpsDashboard />
          <ReportBuilder />
          <SmartArchitecture />
        </div>
      );

    case "distributed":
      return (
        <div className="space-y-5">
          <StageFlow
            stages={cheeziousStages}
            layout="map"
            title="Platform map — select a service"
            caption="Platform-level view from the team. Selected services reflect my contributions; the map does not claim that I built every module."
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { k: "Delivery tracking", v: "Rider and customer positions on Google Maps, with cached recent reads." },
              { k: "Payments", v: "Third-party payment integration with idempotent confirmation handling." },
              { k: "Admin + content", v: "Menu, category, and marketing content managed from the dashboard." },
              { k: "Data layer", v: "PostgreSQL for orders, MongoDB for content, Redis for hot state." },
            ].map((c) => (
              <div key={c.k} className="border border-ink/10 bg-base-2/40 p-4">
                <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-lime/80">{c.k}</div>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{c.v}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case "vault":
      return <VaultPanel />;

    case "inventory":
      return <InventoryMock />;

    case "placeholder":
    default:
      return <PlaceholderPanel name={name} />;
  }
}
