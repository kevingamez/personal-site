import Script from 'next/script'
import type { Metadata } from 'next'
import '@/styles/error-500.css'

export const metadata: Metadata = {
  title: 'Server error - Kevin Gámez',
  description:
    'Something broke while rendering this page on kevingamez.co. Refresh, or head back to the home page.',
  robots: 'noindex,nofollow',
}

export default function ErrorPage() {
  return (
    <div className="err500" lang="en">
      <div className="wrap">
        <div className="tag">Server error</div>
        <h1>
          5<i>0</i>0
        </h1>
        <h2>Something went wrong.</h2>
        <p>Something broke while rendering this page. Try refreshing, or go back home.</p>
        <div className="ctas">
          <a className="btn btn-primary" href="/">
            ← Back home
          </a>
          <button className="btn btn-ghost" type="button" id="refresh-btn">
            ↻ Refresh
          </button>
        </div>

        <div className="console" role="presentation">
          <div className="ln">
            <span className="nm">1</span>
            <span>
              <span className="key">$</span> <span className="mute">curl -i kevingamez.co</span>
            </span>
          </div>
          <div className="ln">
            <span className="nm">2</span>
            <span className="err">HTTP/1.1 500 Internal Server Error</span>
          </div>
          <div className="ln">
            <span className="nm">3</span>
            <span className="mute">x-build: static, amplify</span>
          </div>
        </div>
      </div>

      <Script src="/error-page.js" strategy="afterInteractive" />
    </div>
  )
}
