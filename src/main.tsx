import { StrictMode, type ComponentType } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/tokens.css'
import './styles/base.css'
// A static import: the page ships in the entry chunk, so the hero photo is requested
// as soon as that one script has run, with no second round trip for the app.
// It comes after the global styles, so section CSS keeps winning over base.css.
import App from './App'

type SectionModule = { default: ComponentType }

const root = createRoot(document.getElementById('root')!)

function render(Component: ComponentType) {
  root.render(
    <StrictMode>
      <Component />
    </StrictMode>,
  )
}

function renderMessage(text: string) {
  root.render(<p style={{ padding: 24 }}>{text}</p>)
}

// DEV only: /?only=<id> renders one section alone on the page canvas.
// Ids are the lowercase folder names under src/sections.
const only = import.meta.env.DEV ? new URLSearchParams(window.location.search).get('only') : null

if (import.meta.env.DEV && only) {
  const sections = import.meta.glob<SectionModule>('./sections/*/index.tsx')
  const idOf = (path: string) => path.split('/')[2].toLowerCase()
  const path = Object.keys(sections).find((key) => idOf(key) === only.toLowerCase())

  if (!path) {
    renderMessage(`No section "${only}". Try one of: ${Object.keys(sections).map(idOf).join(', ')}.`)
  } else {
    const id = idOf(path)
    sections[path]()
      .then((mod) => {
        const Section = mod.default
        // Nav and Footer are landmarks of their own; everything else sits in <main>.
        // The nav preview gets extra height so its scrolled state can be checked.
        const Preview = () =>
          id === 'nav' || id === 'footer' ? (
            <div style={{ minHeight: id === 'nav' ? '200vh' : undefined }}>
              <Section />
            </div>
          ) : (
            <main>
              <Section />
            </main>
          )
        render(Preview)
      })
      .catch((error: unknown) => {
        console.error(error)
        renderMessage(`Section "${only}" failed to load. See the console.`)
      })
  }
} else {
  render(App)
}
