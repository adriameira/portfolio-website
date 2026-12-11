const toolLogos = {
  Figma: "/logos/tools/figma.svg",
  FigJam: "/logos/tools/figjam.svg",
  "Figma Make": "/logos/tools/figma-make.svg",
  "Claude Design": "/logos/tools/claude.svg",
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
            backgroundColor: "#fff",
            WebkitMaskImage: `url(${toolLogos[tool]})`,
            maskImage: `url(${toolLogos[tool]})`,
            WebkitMaskSize: "contain",
            maskSize: "contain",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskPosition: "center",
            maskPosition: "center",
          }}
        />
      ))}
    </span>
  )
}
