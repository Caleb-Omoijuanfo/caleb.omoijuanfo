import { Lightbulb, Lock, Users, Wrench } from "lucide-react";
import type { Service } from "@/content/site";

const icons = {
  spark: Lightbulb,
  wrench: Wrench,
  lock: Lock,
  team: Users,
} satisfies Record<Service["icon"], unknown>;

export function ServiceIcon({ name }: { name: Service["icon"] }) {
  const Icon = icons[name];
  return <Icon size={28} strokeWidth={1.75} className="text-accent" aria-hidden="true" />;
}
