const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/something', (req, res) => {
    res.send('<h1>Hello Worldsss!</h1>')
  })
  app.get('/twitter', (req, res) => {
    res.send('Its x now ')
  })
  app.get('/login', (req, res) => {
    res.send('<h1>Login your details</h1>')
  })
  app.get('/golmaal', (req, res) => {
    res.send('<h1>sab golamaal hai !</h1>')
  })

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
