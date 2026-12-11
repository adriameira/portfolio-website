const toolLogos = {
  Figma: "/logos/tools/figma.svg",
  FigJam: "/logos/tools/figjam.svg",
  "Figma Make": "/logos/tools/figma-make.svg",
  "Claude Design": "/logos/tools/claude.svg",
  HeroUI: "/logos/tools/heroui.svg",
} as const

export type ToolName = keyof typeof toolLogos

export function ToolLogos({ tools }: { tools: ToolName[] }) {
  return (
    <span
      data-tool-logos
      style={{ display: "flex", alignItems: "center", gap: 8, paddingTop: 2 }}
    >
      {tools.map((tool) => (
        <span
          key={tool}
          role="img"
          aria-label={tool}
          title={tool}
          style={{
            display: "block",
            flex: "none",
            width: 24,
            height: 24,
            borderRadius: 6,
            backgroundImage: `url(${toolLogos[tool]})`,
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
          }}
        />
      ))}
    </span>
  )
}
