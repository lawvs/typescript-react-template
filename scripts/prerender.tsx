import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import { ServerStyleSheet } from 'styled-components'
import { App } from '../src/app'

export function prerender(template: string, staticOnly: boolean) {
  const sheet = new ServerStyleSheet()
  try {
    const render = staticOnly ? renderToStaticMarkup : renderToString
    const html = render(sheet.collectStyles(<App />))
    return template
      .replace('<!--app-styles-->', () => sheet.getStyleTags())
      .replace('<!--app-html-->', () => html)
  } finally {
    sheet.seal()
  }
}
