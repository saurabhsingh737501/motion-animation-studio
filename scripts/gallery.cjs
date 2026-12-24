// Rebuild the table in community/README.md from the scenes in community/scenes: npm run gallery
const fs = require('fs')
const path = require('path')

const root = path.join(__dirname, '..', 'community')
const rows = fs.readdirSync(path.join(root, 'scenes')).filter((f) => f.endsWith('.cjs')).sort().map((f) => {
  const { title, author } = require(path.join(root, 'scenes', f))
  return `| <img src="previews/${path.basename(f, '.cjs')}.png" width="280" alt="${title}"> | [${title}](scenes/${f}) | [@${author}](https://github.com/${author}) |`
})
const file = path.join(root, 'README.md')
const table = ['| Preview | Scene | Made by |', '|---|---|---|', ...rows].join('\n')
const text = fs.readFileSync(file, 'utf8')
fs.writeFileSync(file, text.replace(/(<!-- gallery:start -->)[\s\S]*(<!-- gallery:end -->)/, (_, a, b) => `${a}\n${table}\n${b}`))
console.log(`${rows.length} scene(s) in the gallery`)
