const nums = [7, 8]

function sortAscending(array) {
  const answer = []

  // di sort dulu dari terkecil
  for (let i = 0; i < array.length; i++) {
    for (let y = 0; y < array.length; y++) {
      if (array[y] > array[y + 1]) {
        let temp = array[y]
        array[y] = array[y + 1]
        array[y + 1] = temp
      }
    }
  }

  // push ke answer kalau ada yang gak include dengan urutan
  for (let i = array[0]; i < array[array.length - 1]; i++) {
    console.log(i, '<<')
    if (!array.includes(i)) {
      answer.push(i)
    }
  }

  // return answer jika ada array, jika tidak, return array dengan mengirim nums terakhir + 1
  if (answer.length > 0) {
    return answer
  } else {
    return [array[array.length - 1] + 1]
  }
}

console.log(sortAscending(nums))
