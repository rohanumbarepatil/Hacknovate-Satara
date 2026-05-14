import { useState } from "react";
import { Bell, PhoneCall, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ContactForm, type ContactInput } from "@/components/forms/ContactForm";

export const EmergencyContactsPage = () => {
  const [contacts, setContacts] = useState<ContactInput[]>([
    { name: "Aarav Patil", phone: "+919876543210", relation: "Family", priority: "primary" },
    { name: "Nisha More", phone: "+919123456780", relation: "Friend", priority: "secondary" }
  ]);
  const [notified, setNotified] = useState<string | null>(null);

  const notify = (name: string) => {
    setNotified(name);
    setTimeout(() => setNotified(null), 3000);
  };

  return (
    <div className="space-y-4">
      {notified && (
        <div className="flex items-center gap-2 rounded-xl bg-aiblue/15 px-4 py-3 text-sm text-aiblue">
          <Bell className="size-4" /> Alert sent to {notified}.
        </div>
      )}
      <Card>
        <h2 className="mb-3 text-lg font-semibold">Add Emergency Contact</h2>
        <ContactForm onAdd={(contact) => setContacts((s) => [contact, ...s])} />
      </Card>
      <div className="grid gap-3 md:grid-cols-2">
        {contacts.map((c, index) => (
          <Card key={`${c.phone}-${index}`}>
            <div className="mb-2 flex items-center justify-between">
              <div>
                <h3 className="font-semibold">{c.name}</h3>
                <p className="text-sm text-silver-gray">{c.relation}</p>
              </div>
              <span className={`rounded-full px-2 py-1 text-xs ${
                c.priority === "primary" ? "bg-danger/20 text-danger" : "bg-white/10 text-silver-gray"
              }`}>{c.priority}</span>
            </div>
            <p className="text-sm">{c.phone}</p>
            <div className="mt-3 flex gap-2">
              <a href={`tel:${c.phone}`} className="flex-1">
                <Button variant="outline" className="w-full">
                  <PhoneCall className="size-4" /> Call
                </Button>
              </a>
              <Button variant="outline" className="flex-1" onClick={() => notify(c.name)}>
                <Bell className="size-4" /> Notify
              </Button>
              <Button variant="ghost" onClick={() => setContacts((s) => s.filter((_, i) => i !== index))}>
                <Trash2 className="size-4 text-danger" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
