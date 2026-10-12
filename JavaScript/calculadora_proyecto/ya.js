function filterGifts(gifts) {
  return gifts.filter((gift) => !gift.includes('#'));
}

const gifts = ['car', 'doll#arm', 'ball', '#train']

const good1 = filterGifts(gifts)
console.log(good1)