import { IncidentReportForm } from "@/components/forms/IncidentReportForm";

export const IncidentReportPage = () => (
  <div className="space-y-4">
    <div>
      <h1 className="text-2xl font-semibold">Report an Incident</h1>
      <p className="text-sm text-silver-gray">Submit details so responders can act immediately.</p>
    </div>
    <IncidentReportForm />
  </div>
);
