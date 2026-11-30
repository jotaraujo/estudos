const res = await fetch('http://localhost:3000/cursos', {
  method: 'POST'
})

const body = await res.text()

console.log(body)