import Script from 'next/script'
import { AnalyticsEvents } from './analytics-events'

// GA4 Measurement ID, e.g. 'G-XXXXXXXXXX'. It is public, not a secret.
// While this is empty, nothing is loaded.
const GA_MEASUREMENT_ID: string = 'G-CJD6BNWY4B'

export function GoogleAnalytics() {
  // Keep local development and Vercel preview deployments out of the reports.
  const enabled =
    process.env.NODE_ENV === 'production' && process.env.VERCEL_ENV !== 'preview'

  if (!enabled || !GA_MEASUREMENT_ID) return null

  return (
    <>
      <Script id="google-analytics-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
      </Script>
      <Script
        id="google-analytics"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <AnalyticsEvents />
    </>
  )
}
