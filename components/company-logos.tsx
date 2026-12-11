import styles from "./site-shell.module.css"

type CompanyLogo = {
  name: string
  src: string
  className: string
}

const companyLogos: CompanyLogo[] = [
  { name: "Harvard University", src: "/logos/harvard-university-white.svg", className: `${styles.logoImage} ${styles.logoHarvard}` },
  { name: "MIT", src: "/logos/mit.svg", className: styles.logoImage },
  { name: "City of Boston", src: "/logos/city-of-boston-white.png", className: styles.logoCityBoston },
  { name: "OKX", src: "/logos/okx.svg", className: styles.logoImage },
  { name: "Nike", src: "/logos/nike.svg?v=2", className: `${styles.logoImage} ${styles.logoNike}` },
  { name: "United Nations", src: "/logos/united-nations-white.png", className: `${styles.logoImage} ${styles.logoUn}` },
  { name: "Designlab", src: "/logos/designlab-white.png", className: styles.logoDesignlab },
  { name: "City of Somerville", src: "/logos/city-of-somerville-white.png", className: styles.logoSomerville },
]

export function LogoStrip() {
  return (
    <div className={styles.logoBlock}>
      <p className={styles.logoTag}>Teams I&apos;ve worked with</p>
      <ul className={styles.logoGrid}>
        {companyLogos.map((company) => (
          <li key={company.name} className={styles.logoCell}>
            <img className={company.className} src={company.src} alt={company.name} />
          </li>
        ))}
      </ul>
    </div>
  )
}
