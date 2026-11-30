const res = await fetch('http://localhost:3000/cursos?curso=html&aula=semantica', {
  method: 'POST'
})

const body = await res.text()

console.log(body)