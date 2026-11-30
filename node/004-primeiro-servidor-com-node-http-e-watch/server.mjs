import { createServer } from 'node:http'

const server = createServer((req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8')

  if (req.method === 'GET' && req.url === '/') {
    res.statusCode = 200
    res.end('Olá mundo')
  } else if (req.method === 'POST' && req.url === '/cursos') {
    res.statusCode = 201
    res.end('Página de cursos')
  } else {
    res.statusCode = 404
    res.end('Página não encontrada')
  }
  console.log(req.method)
})

server.listen(3000, () => {
  console.log('Server rodando em: http://localhost:3000')
})
