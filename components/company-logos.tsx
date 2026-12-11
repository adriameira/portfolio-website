import { Fragment, type CSSProperties } from "react"
import styles from "./site-shell.module.css"

type Crop = { x: number; y: number; w: number; h: number }

type CompanyLogo = {
  name: string
  src: string
  ratio: number
  invert?: boolean
  crop?: Crop
}

// ratio is the width/height of the visible artwork; crop trims transparent padding baked into the source file.
const companyLogos: CompanyLogo[] = [
  {
    name: "Harvard University",
    src: "/logos/harvard-university-white.svg",
    ratio: 3.81,
    invert: true,
    crop: { x: 0.025, y: 0.0699, w: 0.9525, h: 0.8734 },
  },
  { name: "MIT", src: "/logos/mit.svg", ratio: 1.932, invert: true },
  { name: "City of Boston", src: "/logos/city-of-boston-white.png", ratio: 7.538 },
  {
    name: "City of Somerville",
    src: "/logos/city-of-somerville-white.png",
    ratio: 7.364,
    crop: { x: 0.0075, y: 0.2876, w: 0.985, h: 0.4592 },
  },
  { name: "OKX", src: "/logos/okx.svg", ratio: 3.571, invert: true },
  { name: "Nike", src: "/logos/nike.svg?v=2", ratio: 2.989, invert: true },
  {
    name: "United Nations",
    src: "/logos/united-nations-white.png",
    ratio: 3.276,
    crop: { x: 0.0025, y: 0.0081, w: 0.995, h: 0.9838 },
  },
  { name: "Designlab", src: "/logos/designlab-white.png", ratio: 4.545 },
]

function logoStyle({ ratio, crop }: CompanyLogo): CSSProperties {
  const box = { "--logo-ratio": ratio } as CSSProperties
  if (!crop) return box
  return {
    ...box,
    "--crop-width": `${100 / crop.w}%`,
    "--crop-height": `${100 / crop.h}%`,
    "--crop-left": `${-(crop.x / crop.w) * 100}%`,
    "--crop-top": `${-(crop.y / crop.h) * 100}%`,
  } as CSSProperties
}

export function LogoStrip() {
  return (
    <div className={styles.logoBlock}>
      <p className={styles.logoTag}>Teams I&apos;ve worked with</p>
      <ul className={styles.logoGrid}>
        {companyLogos.map((company, index) => (
          <Fragment key={company.name}>
            {index > 0 && (
              <li className={styles.logoDot} aria-hidden="true">
                &bull;
              </li>
            )}
            <li className={styles.logoCell} style={logoStyle(company)}>
              <img
                className={`${styles.logoArt} ${company.crop ? styles.logoCropped : ""} ${company.invert ? styles.logoImage : ""}`}
                src={company.src}
                alt={company.name}
              />
            </li>
          </Fragment>
        ))}
      </ul>
    </div>
  )
}
