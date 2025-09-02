// Displays
const mainDisplay = document.querySelector('#main-display')
const secondDisplay = document.querySelector('#secondary-display')

// Utility buttons
const allClearButton = document.querySelector('#ac-btn')
const floatPointButton = document.querySelector('#dot-btn')
const backspaceButton = document.querySelector('#back-btn')
const equalsToButton = document.querySelector('#equals-btn')

// Special Operators
const powerButton = document.querySelector('#power-btn')
const sqrtButton = document.querySelector('#sqrt-btn')

// Operators
const divisionButton = document.querySelector('#div-btn')
const multiplyButton = document.querySelector('#multiply-btn')
const subtractButton = document.querySelector('#subtract-btn')
const additionButton = document.querySelector('#add-btn')

// Number buttons
const numberButtons = document.querySelectorAll('.num-btn')
// console.log(numberButtons)

numberButtons.forEach(numBtn => {
    numBtn.addEventListener('click', (e) => {
        mainDisplay.textContent += e.target.textContent;
    })
})


const operators = document.querySelectorAll('.op-btn')
operators.forEach(opBtn => {
    if (opBtn.className.includes("special-operators") === false) {
        opBtn.addEventListener('click', (e) => {
            console.log(opBtn.className)
            mainDisplay.textContent += e.target.textContent
        })
    }

})


allClearButton.addEventListener('click', () => {
    mainDisplay.textContent = ""
    secondDisplay.textContent = ""
})


backspaceButton.addEventListener('click', () => {

    if (mainDisplay.textContent !== '') {
        let displayContent = mainDisplay.textContent.split('')
        displayContent.pop()
        mainDisplay.textContent = displayContent.join('')
    }

})