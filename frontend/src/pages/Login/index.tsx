import { ShieldCheck } from "lucide-react";
import { LoginForm } from "@/components/forms/LoginForm";
import { Card } from "@/components/ui/card";

export const LoginPage = () => (
  <div className="grid min-h-screen place-items-center px-4 premium-gradient">
    <Card className="w-full max-w-md animate-rise-in p-6">
      <div className="mb-5 text-center">
        <div className="mx-auto mb-2 grid size-12 place-items-center rounded-xl bg-white/10">
          <ShieldCheck className="size-6 text-aiblue" />
        </div>
        <h1 className="text-2xl font-semibold">Welcome Back</h1>
        <p className="text-sm text-silver-gray">Sign in to your Citizen Safety account.</p>
      </div>
      <LoginForm />
    </Card>
  </div>
);
