import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const themesDir = path.join(__dirname, '../src/theme')

function flattenObject(obj, prefix = '') {
  const result = {}
  for (const key in obj) {
    if (!Object.prototype.hasOwnProperty.call(obj, key)) continue
    const value = obj[key]
    const varName = prefix ? `${prefix}-${key}` : key

    if (typeof value === 'string') {
      result[varName] = value
    } else if (typeof value === 'object' && value !== null) {
      Object.assign(result, flattenObject(value, varName))
    }
  }
  return result
}

async function generateForTheme(themeName) {
  const modulePath = `../src/theme/${themeName}/colors.ts`
  const colorsModule = await import(modulePath)
  const colors = colorsModule.colors
  const flat = flattenObject(colors, 'color')

  const cssContent = `:root {\n${Object.entries(flat)
    .map(([k, v]) => `  --${k}: ${v};`)
    .join('\n')}\n}\n`

  const outFile = path.join(themesDir, themeName, 'colors-generated.css')
  fs.writeFileSync(outFile, cssContent)
  console.log(`✅ Generated CSS variables for theme "${themeName}": ${outFile}`)
}

async function main() {
  const entries = fs.readdirSync(themesDir, { withFileTypes: true })
  const themes = entries
    .filter(e => e.isDirectory())
    .map(e => e.name)

  if (themes.length === 0) {
    console.warn('⚠️  no theme folders found in', themesDir)
    return
  }

  for (const theme of themes) {
    await generateForTheme(theme)
  }
}

main().catch(err => {
  console.error('🔴 Error generating colors:', err)
  process.exit(1)
})