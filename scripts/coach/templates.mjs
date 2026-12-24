const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

function pattern(template) {
  const names = []
  const source = template
    .split(/(\{\{\w+\}\})/)
    .map((part) => {
      const name = /^\{\{(\w+)\}\}$/.exec(part)?.[1]
      if (!name) return escape(part)
      if (names.includes(name)) return `\\k<${name}>`
      names.push(name)
      return `(?<${name}>.+?)`
    })
    .join('')
  return { regex: new RegExp(`^${source}$`), weight: template.replace(/\{\{\w+\}\}/g, '').length }
}

function leaves(tree, path, out) {
  for (const [name, value] of Object.entries(tree)) {
    if (typeof value === 'string')
      out.push({
        key: [...path, name]
          .join('.')
          .replace(/_(one|other)$/, '')
          .replace(/\.text$/, ''),
        ...pattern(value),
      })
    else leaves(value, [...path, name], out)
  }
  return out
}

export function reader(tree) {
  const known = leaves(tree, [], []).sort((a, b) => b.weight - a.weight)
  return (text) => {
    for (const { key, regex } of known) {
      const found = regex.exec(text)
      if (found) return { key, values: found.groups ?? {} }
    }
    return null
  }
}
