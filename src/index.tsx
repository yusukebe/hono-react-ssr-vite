import { Hono } from 'hono'
import { renderToString } from 'react-dom/server'
import { ViteClient, Link } from 'vite-ssr-components/react'

const app = new Hono()

app.get('/', async (c) => {
  return c.html(
    renderToString(
      <html>
        <head>
          <ViteClient />
          <Link href="/src/style.css" rel="stylesheet" />
        </head>
        <body>
          <h1>Hi</h1>
        </body>
      </html>
    )
  )
})

export default app
