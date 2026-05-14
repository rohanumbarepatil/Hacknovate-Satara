import { useEffect, useRef, useState } from "react";
import { Camera, CheckCircle2, Mic, PhoneCall, Timer } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SOSButton } from "@/components/emergency/SOSButton";
import { EmergencyStatus } from "@/components/emergency/EmergencyStatus";

const STEPS = [
  "Acquiring your location...",
  "Notifying emergency contacts...",
  "Contacting nearest responder...",
  "Help is on the way!"
];

export const SOSPage = () => {
  const [active, setActive] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [step, setStep] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const activate = () => {
    if (active) {
      setActive(false);
      setCountdown(0);
      setStep(0);
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }
    setActive(true);
    setStep(0);
    setCountdown(0);
    let elapsed = 0;
    timerRef.current = setInterval(() => {
      elapsed++;
      setCountdown(elapsed);
      setStep(Math.min(Math.floor(elapsed / 3), STEPS.length - 1));
      if (elapsed >= (STEPS.length - 1) * 3) {
        if (timerRef.current) clearInterval(timerRef.current);
      }
    }, 1000);
  };

  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current); }, []);

  return (
    <div className="space-y-4">
      <Card className="premium-gradient text-center">
        <p className="mb-3 text-sm uppercase tracking-widest text-silver-gray">Emergency Command</p>
        <SOSButton onClick={activate} active={active} />
        {active ? (
          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-center gap-2 text-sm text-emerald-400">
              <Timer className="size-4 animate-pulse" />
              <span>{countdown}s elapsed</span>
            </div>
            <p className="text-sm font-medium text-offwhite">{STEPS[step]}</p>
            <div className="mx-auto flex w-fit gap-2 pt-1">
              {STEPS.map((s, i) => (
                <div
                  key={s}
                  className={`h-1.5 w-8 rounded-full transition-all ${
                    i <= step ? "bg-emerald-400" : "bg-white/20"
                  }`}
                />
              ))}
            </div>
            {step === STEPS.length - 1 && (
              <p className="flex items-center justify-center gap-1 text-sm text-emerald-400">
                <CheckCircle2 className="size-4" /> Responders have been alerted
              </p>
            )}
          </div>
        ) : (
          <p className="mt-4 text-sm text-silver-gray">
            One tap triggers location sharing, contact alerts, and dispatch workflow.
          </p>
        )}
      </Card>
      <div className="grid gap-4 md:grid-cols-2">
        <EmergencyStatus active={active} step={step} />
        <Card>
          <h3 className="mb-3 text-lg font-semibold">Quick Response Controls</h3>
          <div className="grid gap-2 sm:grid-cols-2">
            <a href="tel:112">
              <Button variant="outline" className="w-full">
                <PhoneCall className="size-4" /> Call 112
              </Button>
            </a>
            <Button variant="outline" disabled>
              <Mic className="size-4" /> Audio Trigger
            </Button>
            <Button variant="outline" className="sm:col-span-2" disabled>
              <Camera className="size-4" /> Video Stream
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};
