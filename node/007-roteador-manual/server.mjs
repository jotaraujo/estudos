import { createServer } from 'node:http'
import { Router } from './router.mjs'

const router = new Router()

router.get('/', (req, res) => {
  req.setHeader('Content-Type', 'text/html')
  res.end('Home')
})

router.get('/produto/notebook', (req, res) => {
  req.setHeader('Content-Type', 'text/html')
  res.end('Produtos - Notebook')
})

router.post('/produto', (req, res) => {
  req.setHeader('Content-Type', 'text/html')
  res.end('Notebook Post')
})

console.log(router.routes)

const server = createServer(async (req, res) => {
  res.setHeader('Content-Type', 'application/json')
  const url = new URL(req.url, 'http://localhost')

  const handler = router.find(req.method, url.pathname)
  if (handler) {
    handler(req, res)
  } else {
    res.statusCode = 404
    res.end(JSON.stringify({ message: 'Route not found' }))
  }
})

server.listen(3000, () => {
  console.log('Server rodando em: http://localhost:3000')
})
