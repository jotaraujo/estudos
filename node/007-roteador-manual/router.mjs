export class Router {
  routes = {
    GET: {},
    POST: {}
  }
  get(route, handler) {
    this.routes['GET'][route] = handler
  }
  post(route, handler) {
    this.routes['POST'][route] = handler
  }
  find(method, route) {
    return this.routes[method]?.[route] || null
  }
}

// Forma mais simples de criar rotas, sem precisar instanciar a classe Router
// export const routes = {
//   GET: {
//     Rota : função handler(req, res)
//     '/': (req, res) => {
//       res.end('Home')
//     },
//     Rota : função handler(req, res)
//     '/cursos': (req, res) => {
//       res.end('Página de Cursos')
//     }
//   },
//   POST: {
//     Rota : função handler(req, res)
//     '/cursos':(req, res) => {
//       res.end('Crie um curso novo')
//     }
//   }
// }
