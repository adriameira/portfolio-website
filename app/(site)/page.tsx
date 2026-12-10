import type { Metadata } from "next"
import { HomeShell } from "../../components/home-shell"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

export default function Home() {
  return <HomeShell />
}
