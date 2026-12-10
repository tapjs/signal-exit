const { onExit } = require('../../')
const { writeSync } = require('fs')
const [, , mode, code] = process.argv

if (mode === 'emit') {
  process.on('exit', () => {
    process.exitCode = code
  })
}

onExit((code, signal) => {
  writeSync(1, JSON.stringify([code, signal]))
  if (mode === 'reallyExit') process.exitCode = '0x2a'
})

if (mode === 'reallyExit') process.reallyExit(Number(code))
