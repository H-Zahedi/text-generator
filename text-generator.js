const dummyText = [
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  'Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra.',
  'Sed augue ipsum, egestas nec, vestibulum et, malesuada adipiscing, dui. Pellentesque fermentum dolor.',
  'Aliquam quam lectus, facilisis auctor, ultrices ut, elementum vulputate, nunc.',
  'In hac habitasse platea dictumst. Praesent nec nisl at elit commodo aliquet.',
  'Etiam sit amet orci eget eros faucibus tincidunt. Duis leo. Sed fringilla mauris sit amet nibh.'
];

let $ = document
const amountInputElem = $.querySelector('#amount')
const generateBtnElem = $.querySelector('button')
const resultElem = $.querySelector('#result')

generateBtnElem.addEventListener('click', function(e) {
    e.preventDefault()

    let amountElemValue = amountInputElem.value
    let randomTextIndex = Math.floor(Math.random() * dummyText.length)

    if (amountElemValue < 0 || amountElemValue > 9 || amountElemValue === '' || isNaN(amountElemValue)) {
        resultElem.innerHTML = dummyText[randomTextIndex]
    } else {
        let slicedArray = dummyText.slice(0, amountElemValue)

        let finalTextsArray = slicedArray.map(function (item) {
            return '<p>'+ item + '</p>'
        }).join('')

        resultElem.innerHTML = finalTextsArray
    }
})