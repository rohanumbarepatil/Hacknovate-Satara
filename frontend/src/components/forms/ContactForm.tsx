import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

export interface ContactInput {
  name: string;
  phone: string;
  relation: string;
  priority: "primary" | "secondary";
}

export const ContactForm = ({ onAdd }: { onAdd: (value: ContactInput) => void }) => {
  const [form, setForm] = useState<ContactInput>({
    name: "",
    phone: "",
    relation: "Family",
    priority: "primary"
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(form);
    setForm({ name: "", phone: "", relation: "Family", priority: "primary" });
  };

  return (
    <form onSubmit={submit} className="grid gap-2 md:grid-cols-4">
      <Input placeholder="Name" value={form.name} onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))} />
      <Input placeholder="Phone" value={form.phone} onChange={(e) => setForm((s) => ({ ...s, phone: e.target.value }))} />
      <Select value={form.relation} onChange={(e) => setForm((s) => ({ ...s, relation: e.target.value }))}>
        <option>Family</option>
        <option>Friend</option>
        <option>Neighbor</option>
        <option>Medical</option>
      </Select>
      <div className="flex gap-2">
        <Select value={form.priority} onChange={(e) => setForm((s) => ({ ...s, priority: e.target.value as ContactInput["priority"] }))}>
          <option value="primary">Primary</option>
          <option value="secondary">Secondary</option>
        </Select>
        <Button type="submit">Add</Button>
      </div>
    </form>
  );
};
