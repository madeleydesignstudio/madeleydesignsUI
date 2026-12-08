import { Marquee } from "@/registry/madeleydesigns/marquee/marquee"

const sectors = ["Structural engineers", "Architects", "Fabricators", "Surveyors", "Contractors", "Developers"]

export default function MarqueeDemo() {
  return (
    <Marquee label="Who we build for" duration={30} className="w-full">
      {sectors.map((sector) => (
        <span key={sector} className="text-3xl font-bold tracking-[-0.03em] whitespace-nowrap">
          {sector}
        </span>
      ))}
    </Marquee>
  )
}
