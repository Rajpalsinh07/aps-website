import {
  BadgeCheck,
  Box,
  Boxes,
  Building2,
  Cable,
  Car,
  Factory,
  Handshake,
  Headset,
  House,
  Layers,
  Lightbulb,
  type LucideIcon,
  type LucideProps,
  Package,
  Paintbrush,
  Plug,
  ShieldAlert,
  Sparkles,
  SquareStack,
  Truck,
  Warehouse,
  Wrench,
  Zap,
} from "lucide-react";
import type { IconName } from "@/types";

const icons: Record<IconName, LucideIcon> = {
  package: Package,
  paintbrush: Paintbrush,
  layers: Layers,
  "shield-alert": ShieldAlert,
  zap: Zap,
  box: Box,
  plug: Plug,
  lightbulb: Lightbulb,
  cable: Cable,
  "square-stack": SquareStack,
  wrench: Wrench,
  warehouse: Warehouse,
  truck: Truck,
  "building-2": Building2,
  car: Car,
  factory: Factory,
  home: House,
  handshake: Handshake,
  "badge-check": BadgeCheck,
  headset: Headset,
  boxes: Boxes,
  sparkles: Sparkles,
};

/** Renders a data-driven icon by name. Decorative by default. */
export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Component = icons[name];
  return <Component aria-hidden="true" focusable="false" {...props} />;
}
