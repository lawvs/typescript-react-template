import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { expect, it } from 'vitest'

import { App } from '../app'

it('renders the template title and license', () => {
  const div = document.createElement('div')
  const root = createRoot(div)
  try {
    flushSync(() => root.render(<App />))
    expect(div.textContent).toContain('Typescript React Template')
    expect(div.querySelector('footer')?.textContent).toBe(
      'licensed under the MIT license.',
    )
  } finally {
    root.unmount()
  }
})
