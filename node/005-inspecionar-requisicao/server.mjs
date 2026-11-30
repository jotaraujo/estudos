import { createServer } from 'node:http'

const server = createServer((req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8')
  const url = new URL(req.url, 'http://localhost')
  const curso = url.searchParams.get('curso')
  const aula = url.searchParams.get('aula')

  if (req.method === 'GET' && req.url === '/') {
    res.statusCode = 200
    res.end('Olá mundo')
  } else if (req.method === 'POST' && url.pathname === '/cursos') {
    res.statusCode = 201
    res.end(`Curso: ${curso}, ${aula}`)
  } else {
    res.statusCode = 404
    res.end('Página não encontrada')
  }
  console.log(req.method)
  console.log(url)
  console.log(req.headers)
})

server.listen(3000, () => {
  console.log('Server rodando em: http://localhost:3000')
})
