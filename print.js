const {Chalk} = require('chalk')
const green = new Chalk({level: 2}).hex('#65af9c')
const red = new Chalk({level: 2}).hex('#e88a8ac6')
const yellow = new Chalk({level: 2}).hex('#f8f85ba3')
const blue = new Chalk({level: 2}).hex('#2f62afbf')
const white = new Chalk({level: 2}).hex('#ffffffb4')
const grey = new Chalk({level: 2}).hex('#80808083')

const pre = {
  red: str => red(str),
  green: str => green(str),
  yellow: str => yellow(str),
  blue: str => blue(str),
  white: str => white(str),
  grey: str => grey(str),
}

module.exports = {
  print, pstr,
}
// keep print and pstr separate for backwards compatibility
function print (str, color){
  return pre[color](str)
}

function pstr (str, color){
  return pre[color](str)
}

// function print(str, color){
//   const c = color || 'green'
//   switch(c){
//     case 'red': {
//       console.log(red(str))
//       break 
//     }
//     case 'green': {
//       console.log(green(str))
//       break
//     }
//     case 'yellow': {
//       console.log(yellow(str))
//       break
//     }
//     case 'blue': {
//       console.log(blue(str))
//       break
//     }
//     case 'white': {
//       console.log(white(str))
//       break
//     }
//     case 'grey': {
//       console.log(grey(str))
//       break
//     }
//   }
// }