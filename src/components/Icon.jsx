import React from "react"
import {
  AppWindow,
  BrainCircuit,
  PenTool,
  MonitorSmartphone,
  Gauge,
  MessagesSquare,
  Sparkles,
} from "lucide-react"

/** Иконки, которые можно указывать строкой в content/data/*.yml */
const icons = {
  "app-window": AppWindow,
  "brain-circuit": BrainCircuit,
  "pen-tool": PenTool,
  "monitor-smartphone": MonitorSmartphone,
  gauge: Gauge,
  "messages-square": MessagesSquare,
}

export default function Icon({ name, ...props }) {
  const Component = icons[name] || Sparkles
  return <Component aria-hidden="true" {...props} />
}
