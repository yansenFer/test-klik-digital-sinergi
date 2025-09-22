function isValidName(name) {
  // pecah dijadiin array string
  const parts = name.trim().split(/\s+/)
  // kalau nama kurang panjang
  if (parts.length < 2 || parts.length > 3) return false

  const isInitial = (s) => /^[A-Z]\.$/.test(s)
  const isWord = (s) => /^[A-Z][a-z]+$/.test(s)

  //   kalau ada kata bukan initial atau word
  if (!parts.every((p) => isInitial(p) || isWord(p))) return false

  //   cek kata terakhir harus word
  if (!isWord(parts[parts.length - 1])) return false

  if (parts.length === 3 && isInitial(parts[0]) && isWord(parts[1]))
    return false

  return true
}

console.log(isValidName('Ivan'))
console.log(isValidName('I Tri'))
console.log(isValidName('I. T Septian'))
console.log(isValidName('i. Tri'))
console.log(isValidName('I. septian'))
console.log(isValidName('i. t. Septian'))
console.log(isValidName('I. Tri Septian'))
console.log(isValidName('I. T. S.'))
console.log(isValidName('Ivan. Tri Septian'))

console.log(isValidName('I. Septian')) // true
