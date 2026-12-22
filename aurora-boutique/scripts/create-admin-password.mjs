import { randomBytes, scryptSync } from 'node:crypto'
import { stdin, stdout } from 'node:process'

if (!stdin.isTTY || !stdin.setRawMode) throw new Error('Execute este comando em um terminal interativo.')
stdout.write('Digite uma senha de administradora (mínimo 14 caracteres): ')
stdin.setEncoding('utf8')
stdin.setRawMode(true)
stdin.resume()

let password = ''
const passwordInput = new Promise(resolve => {
  const read = chunk => {
    for (const character of chunk) {
      if (character === '\u0003') {
        stdin.setRawMode(false)
        stdin.pause()
        stdout.write('\nCancelado.\n')
        process.exit(1)
      }
      if (character === '\r' || character === '\n') {
        stdin.off('data', read)
        stdin.setRawMode(false)
        stdin.pause()
        stdout.write('\n')
        resolve(password)
        return
      }
      if (character === '\u007f' || character === '\b') password = Array.from(password).slice(0, -1).join('')
      else if (character >= ' ') password += character
    }
  }
  stdin.on('data', read)
})

try {
  password = await passwordInput
  if (password.length < 14) throw new Error('A senha precisa ter pelo menos 14 caracteres.')
  const salt = randomBytes(16)
  const key = scryptSync(password, salt, 64)
  stdout.write(`ADMIN_PASSWORD_HASH=scrypt$${salt.toString('base64url')}$${key.toString('base64url')}\n`)
} finally {
  password = ''
  if (stdin.isTTY) stdin.setRawMode(false)
}
