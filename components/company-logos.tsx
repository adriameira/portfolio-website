import styles from "./site-shell.module.css"

type CompanyLogo =
  | { name: string; kind: "image"; src: string; className?: string }
  | { name: string; kind: "text"; label: string; small?: boolean }
  | { name: string; kind: "designlab" | "bkc" | "city-boston"; src: string }

const companyLogos: CompanyLogo[] = [
  { name: "OKX", kind: "image", src: "/logos/okx.svg" },
  { name: "OKCoin", kind: "image", src: "/logos/logotype.svg" },
  { name: "Pyxos AI", kind: "image", src: "/logos/logo-white.svg" },
  { name: "Orderful", kind: "text", label: "Orderful" },
  { name: "Harvard University", kind: "image", src: "/logos/harvard-university-white.svg", className: styles.logoHarvard },
  { name: "MIT", kind: "image", src: "/logos/mit.svg" },
  { name: "Berkman Klein Center", kind: "bkc", src: "/logos/berkman-klein-center.svg" },
  { name: "United Nations", kind: "text", label: "United Nations" },
  { name: "Designlab", kind: "designlab", src: "/logos/designlab-white.png" },
  { name: "Eddi", kind: "image", src: "/logos/eddi.svg", className: styles.logoEddi },
  { name: "City of Boston", kind: "city-boston", src: "/logos/city-of-boston.png" },
  { name: "Nike", kind: "image", src: "/logos/nike.svg?v=2", className: styles.logoNike },
  { name: "L'Occitane", kind: "text", label: "L'Occitane", small: true },
  { name: "IORQ", kind: "image", src: "/logos/logo.svg" },
]

function LogoItem({ company }: { company: CompanyLogo }) {
  switch (company.kind) {
    case "text":
      return (
        <span
          className={`${styles.logoText}${company.small ? ` ${styles.logoTextSmall}` : ""}`}
          role="img"
          aria-label={company.name}
        >
          {company.label}
        </span>
      )
    case "designlab":
      return <img className={styles.logoDesignlab} src={company.src} alt={company.name} />
    case "bkc":
      return <img className={styles.logoBkc} src={company.src} alt={company.name} />
    case "city-boston":
      return (
        <span className={styles.logoCityBoston}>
          <img src={company.src} alt={company.name} />
        </span>
      )
    default:
      return (
        <img
          className={`${styles.logoImage}${company.className ? ` ${company.className}` : ""}`}
          src={company.src}
          alt={company.name}
        />
      )
  }
}

export function LogoStrip() {
  return (
    <div className={styles.logoBlock}>
      <p className={styles.logoTag}>Teams I&apos;ve worked with</p>
      <ul className={styles.logoGrid}>
        {companyLogos.map((company) => (
          <li key={company.name} className={styles.logoCell}>
            <LogoItem company={company} />
          </li>
        ))}
      </ul>
    </div>
  )
}
