function validate(entries) {
  if (!Array.isArray(entries)) throw new TypeError('Expected an array')
  for (const entry of entries) {
    if (typeof entry?.label !== 'string' || typeof entry.units !== 'bigint') {
      throw new TypeError('Expected a string label and BigInt units')
    }
  }
}

export function balance(entries) {
  validate(entries)
  return entries.reduce((sum, entry) => sum + entry.units, 0n)
}

function decimal(units) {
  const magnitude = units < 0n ? -units : units
  return (units < 0n ? '-' : '') + (magnitude / 100n) + '.' +
    String(magnitude % 100n).padStart(2, '0')
}

export function toCSV(entries) {
  validate(entries)
  const lines = ['label,amount']
  for (const {label, units} of entries) {
    const prefix = /^[\s\x00-\x1f]*[=+@-]/u.test(label) ? "'" : ''
    lines.push('"' + prefix + label.replaceAll('"', '""') + '",' + decimal(units))
  }
  return lines.join('\r\n') + '\r\n'
}
