import styles from "./site-shell.module.css"

type CompanyLogo =
  | { name: string; kind: "text" }
  | { name: string; kind: "icon" | "wordmark"; src: string; wide?: boolean; showLabel?: boolean }
  | { name: string; kind: "designlab"; src: string }
  | { name: string; kind: "eddi"; src: string }
  | { name: string; kind: "city-boston"; src: string }
  | { name: string; kind: "bkc"; src: string }

const companyLogos: CompanyLogo[] = [
  { name: "OKX", kind: "wordmark", src: "/logos/okx.svg" },
  { name: "OKCoin", kind: "wordmark", src: "/logos/logotype.svg" },
  { name: "Pyxos AI", kind: "wordmark", src: "/logos/logo-white.svg" },
  {
    name: "Orderful",
    kind: "icon",
    src: "https://admin.orderful.com/static/media/orderful-logo-asterisk.1abffb6cb8b75aa4b51d426cd921d25a.svg",
    showLabel: true,
  },
  { name: "Harvard University", kind: "wordmark", src: "/logos/harvard-university-white.svg", wide: true },
  { name: "MIT", kind: "wordmark", src: "/logos/mit.svg" },
  { name: "Berkman Klein Center", kind: "bkc", src: "/logos/berkman-klein-center.svg" },
  { name: "United Nations", kind: "icon", src: "https://thesvg.org/icons/united-nations/mono.svg", showLabel: true },
  { name: "Designlab", kind: "designlab", src: "/logos/designlab-white.png" },
  { name: "Eddi", kind: "eddi", src: "/logos/eddi.svg" },
  { name: "City of Boston", kind: "city-boston", src: "/logos/city-of-boston.png" },
  { name: "Nike", kind: "wordmark", src: "/logos/nike.svg?v=2" },
  {
    name: "L'Occitane en Provence",
    kind: "wordmark",
    src: "https://www.loccitane.com/on/demandware.static/Sites-OCC-Site/-/default/dwd9d33844/img/logo.svg",
  },
  { name: "IORQ", kind: "wordmark", src: "/logos/logo.svg" },
]

function LogoItem({ company }: { company: CompanyLogo }) {
  if (company.kind === "bkc") {
    return (
      <span className={styles.logoBkc}>
        <img src={company.src || "/placeholder.svg"} alt={company.name} />
      </span>
    )
  }
  if (company.kind === "designlab") {
    return <img className={styles.logoDesignlab} src={company.src || "/placeholder.svg"} alt={company.name} />
  }
  if (company.kind === "eddi") {
    return (
      <span className={styles.logoEddi}>
        <img src={company.src || "/placeholder.svg"} alt={`${company.name} logo`} />
      </span>
    )
  }
  if (company.kind === "wordmark" && company.name === "MIT") {
    return (
      <span className={styles.logoMit}>
        <img src={company.src || "/placeholder.svg"} alt={`${company.name} logo`} />
      </span>
    )
  }
  if (company.kind === "city-boston") {
    return (
      <span className={styles.logoCityBoston}>
        <img src={company.src || "/placeholder.svg"} alt={company.name} />
      </span>
    )
  }
  if (company.kind === "text") {
    return <span className={styles.logoWordmark}>{company.name}</span>
  }
  if (company.kind === "icon" && company.showLabel) {
    return (
      <span className={styles.logoBrand}>
        <img className={styles.logoImage} src={company.src || "/placeholder.svg"} alt="" aria-hidden="true" />
        <span className={styles.logoWordmark}>{company.name}</span>
      </span>
    )
  }
  return (
    <img
      className={`${styles.logoImage}${company.wide ? ` ${styles.logoImageWide}` : ""}`}
      src={company.src || "/placeholder.svg"}
      alt={company.name}
    />
  )
}

function LogoList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className={styles.logoList} aria-hidden={hidden || undefined}>
      {companyLogos.map((company) => (
        <li key={company.name}>
          <LogoItem company={company} />
        </li>
      ))}
    </ul>
  )
}

export function LogoStrip() {
  return (
    <div className={styles.logoStrip}>
      <p className={styles.logoTag}>Teams I&apos;ve worked with</p>
      <div className={styles.marquee}>
        <div className={styles.marqueeTrack}>
          <LogoList />
          <LogoList hidden />
        </div>
      </div>
    </div>
  )
}
