const res = await fetch('http://localhost:3000/produto/dsajhgd', {
  method: 'POST'
})

const data = await res.text()

console.log(data)