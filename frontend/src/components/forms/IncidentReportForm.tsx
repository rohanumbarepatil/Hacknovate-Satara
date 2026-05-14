import { useMemo, useState } from "react";
import { CheckCircle2, MapPin, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useGeoLocation } from "@/hooks/useGeoLocation";

const now = () => new Date().toISOString().slice(0, 16);

export const IncidentReportForm = () => {
  const { position } = useGeoLocation();
  const [type, setType] = useState("Road Accident");
  const [severity, setSeverity] = useState("moderate");
  const [timestamp, setTimestamp] = useState(now());
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const locationHint = useMemo(() => (location ? location : "Use browser geolocation or map pin"), [location]);

  const autoDetect = () => {
    if (position) setLocation(`${position.lat.toFixed(5)}, ${position.lng.toFixed(5)}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
    }, 1200);
  };

  return (
    <Card className="space-y-4">
      {submitted && (
        <div className="flex items-center gap-2 rounded-xl bg-emerald-500/15 px-4 py-3 text-sm text-emerald-400">
          <CheckCircle2 className="size-4 shrink-0" />
          Incident reported successfully. Responders have been notified.
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm text-silver-gray">Incident Type</label>
            <Select value={type} onChange={(e) => setType(e.target.value)}>
              <option>Road Accident</option>
              <option>Medical Emergency</option>
              <option>Fire Outbreak</option>
              <option>Theft / Assault</option>
              <option>Natural Hazard</option>
            </Select>
          </div>
          <div>
            <label className="mb-1 block text-sm text-silver-gray">Severity</label>
            <Select value={severity} onChange={(e) => setSeverity(e.target.value)}>
              <option value="low">Low</option>
              <option value="moderate">Moderate</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </Select>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm text-silver-gray">Timestamp</label>
            <Input type="datetime-local" value={timestamp} onChange={(e) => setTimestamp(e.target.value)} />
          </div>
          <div>
            <label className="mb-1 block text-sm text-silver-gray">Location</label>
            <div className="flex gap-2">
              <Input placeholder="Auto-detected / manual" value={location} onChange={(e) => setLocation(e.target.value)} />
              <Button type="button" variant="outline" onClick={autoDetect} title="Use my location">
                <MapPin className="size-4" />
              </Button>
            </div>
            <p className="mt-1 text-xs text-silver-gray">{locationHint}</p>
          </div>
        </div>
        <div>
          <label className="mb-1 block text-sm text-silver-gray">Description & Notes</label>
          <Textarea rows={5} placeholder="Describe what happened, visible risks, injuries, and nearby landmarks." value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div>
          <label className="mb-1 block text-sm text-silver-gray">Upload Evidence (Image/Video)</label>
          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-white/20 p-4 text-sm text-silver-gray hover:border-white/40 transition">
            <Upload className="size-4" />
            Attach files
            <input type="file" className="hidden" multiple accept="image/*,video/*" />
          </label>
        </div>
        <Button type="submit" className="w-full md:w-auto" disabled={loading}>
          {loading ? "Submitting..." : "Submit Incident Report"}
        </Button>
      </form>
    </Card>
  );
};
