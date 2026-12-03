const res = await fetch('http://localhost:3000/produto/notebook', {
  method: 'GET'
})

const body = await res.text()
console.log(body)
console.log(res)
