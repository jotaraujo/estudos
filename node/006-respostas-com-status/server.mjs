import { createServer } from 'node:http'

const server = createServer(async (req, res) => {
  res.setHeader('Content-Type', 'application/json')
  const url = new URL(req.url, 'http://localhost')

  if (req.method === 'GET' && url.pathname === '/') {
    res.statusCode = 200
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.end(`
        <h1>Home<h1/>
      `)
  } else if (req.method === 'POST' && url.pathname === '/produto') {
    res.statusCode = 200
    res.end(JSON.stringify({ message: 'Produto criado com sucesso' }))
  } else {
    res.statusCode = 404
    res.end(JSON.stringify({ message: 'Route not found' }))
  }
})

server.listen(3000, () => {
  console.log('Server rodando em: http://localhost:3000')
})
