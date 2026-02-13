const buttonNo = document.querySelector('#no')
const buttonYes = document.querySelector('#yes')
const buttonCarta = document.querySelector('#carta')

let fontSize = 2

let messages = [
  'Estas segurx?',
  'Piensalo bien',
  'Piensalo muy bien',
  'Piensalo',
  'Mira el otro botón'
]

buttonNo.addEventListener('click', () => {
  fontSize = fontSize + .5
  buttonYes.style.fontSize = `${fontSize}rem`

  const indexRandom = Math.floor(Math.random() * messages.length)

  buttonNo.textContent = messages[indexRandom]
})

buttonYes.addEventListener('click', () => {
  document.querySelector('#message').style.display = 'flex'
})
// buttonCarta.addEventListener('click', () => {
//   document.querySelector('#message').style.display = 'flex'
// })