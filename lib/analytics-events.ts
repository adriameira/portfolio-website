// Custom Google Analytics events for the portfolio funnel:
//   case_study_open -> case_study_section -> case_study_finish -> contact_click
// plus site_click, which records every link and button press.
// If Google Analytics isn't loaded, nothing is sent.

type Params = Record<string, string | number>
type Send = (event: string, params: Params) => void

const CASE_STUDY_PATH = /^\/case-studies\/([^/]+)\/?$/
const EMAIL = /[^\s@]+@[^\s@]+\.[^\s@]+/g

function caseStudyFrom(path: string) {
  return path.match(CASE_STUDY_PATH)?.[1]
}

function contactMethod(href: string) {
  if (href.startsWith("mailto:")) return "email"
  if (/\/adria-meira-cv\.pdf$/.test(href)) return "cv"
  if (/linkedin\.com\/in\/adriameira\/?$/.test(href)) return "linkedin"
  return undefined
}

function labelFor(el: Element) {
  const text =
    el.getAttribute("aria-label") ||
    el.querySelector("h2, h3")?.textContent ||
    el.textContent ||
    el.querySelector("img")?.getAttribute("alt") ||
    "unlabeled"
  return text.replace(EMAIL, "email address").replace(/\s+/g, " ").trim().slice(0, 100)
}

function areaFor(el: Element) {
  if (el.closest("aside")) return "sidebar"
  if (el.closest("footer")) return "footer"
  if (el.closest("header")) return "header"
  return "content"
}

/** Reports every click on a link or button. Returns a cleanup function. */
export function trackClicks(send: Send) {
  const onClick = (event: MouseEvent) => {
    const el = event.target instanceof Element ? event.target.closest("a, button") : null
    if (!el) return
    const href = el.getAttribute("href") ?? ""
    const method = contactMethod(href)
    const area = areaFor(el)
    const study = caseStudyFrom(window.location.pathname)

    send("site_click", {
      click_label: labelFor(el),
      click_area: area,
      // Never send the email address itself.
      click_target: href.startsWith("mailto:") ? "email" : href || "button",
      ...(study && { case_study: study }),
    })
    if (method) {
      send("contact_click", {
        contact_method: method,
        click_area: area,
        ...(study && { case_study: study }),
      })
    }
  }
  // Capture phase, so handlers that stop the event can't hide a click.
  document.addEventListener("click", onClick, true)
  return () => document.removeEventListener("click", onClick, true)
}

/** Reports which case study was opened and each section reached, once per visit to the page. */
export function trackCaseStudy(path: string, send: Send) {
  const study = caseStudyFrom(path)
  if (!study) return () => {}

  send("case_study_open", { case_study: study })

  let observer: IntersectionObserver | undefined
  const attach = () => {
    const sections = [...document.querySelectorAll('section[aria-labelledby$="-title"]')]
    if (sections.length === 0) return false
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          observer?.unobserve(entry.target)
          // A section can list several ids; the first is enough to name it.
          const id = entry.target.getAttribute("aria-labelledby")?.split(" ")[0] ?? ""
          const position = sections.indexOf(entry.target) + 1
          const name = id.replace(/-title$/, "")
          send("case_study_section", {
            case_study: study,
            // Numbered so reports sort in reading order, e.g. "03 okx-framing".
            section_name: `${String(position).padStart(2, "0")} ${name}`,
          })
          if (/(^|-)results?$/.test(name)) send("case_study_finish", { case_study: study })
        }
      },
      // Count a section once it reaches the lower third of the screen.
      { rootMargin: "0px 0px -30% 0px" },
    )
    sections.forEach((section) => observer?.observe(section))
    return true
  }

  // The content may still be streaming in.
  let poll: number | undefined
  if (!attach()) {
    poll = window.setInterval(() => {
      if (attach()) window.clearInterval(poll)
    }, 250)
  }
  return () => {
    observer?.disconnect()
    window.clearInterval(poll)
  }
}
