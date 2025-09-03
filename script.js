// Displays
const mainDisplay = document.querySelector('#main-display')
const secondDisplay = document.querySelector('#secondary-display')

// Utility buttons
const allClearButton = document.querySelector('#ac-btn')
const floatPointButton = document.querySelector('#dot-btn')
const backSpaceButton = document.querySelector('#back-btn')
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

// Colors
const mainDisplayColor = "#E3E1E9"
const secondDisplayColor = "#E5BAD8"
const errorColor = "#FFB4AB"

// 
let lastOperatorUsed = ""
let errorOccured = false

numberButtons.forEach(numBtn => {
    numBtn.addEventListener('click', (e) => {

        if (errorOccured) {
            clear()
            mainDisplay.style.color = mainDisplayColor
            secondDisplay.style.color = secondDisplayColor
        }

        mainDisplay.textContent += e.target.textContent;
    })
})


const operators = document.querySelectorAll('.op-btn')
operators.forEach(opBtn => {
    if (opBtn.className.includes("special-operators") === false) {
        opBtn.addEventListener('click', (e) => {

            console.log("lastOperatorUsed: ", lastOperatorUsed)

            if (mainDisplay.textContent !== '') { // dont add operators if display is empty

                // before adding a new operator to main display
                // we need to simplify the existing operation on the display if any

                // checking if there exist any operation on the display already, 
                // before adding another operator
                if (lastOperatorUsed !== '') {
                    // main display is not empty and last used operator is not empty
                    // which means equation exists on main display

                    let currentEquationArr = mainDisplay.textContent.split(lastOperatorUsed)

                    if (currentEquationArr.length === 2 && currentEquationArr[1] !== '') {
                        const [a, b] = currentEquationArr
                        let prevOperationResult = operate(a, b, lastOperatorUsed)

                        if (typeof prevOperationResult === 'number') {
                            mainDisplay.textContent = prevOperationResult
                            secondDisplay.textContent = `${currentEquationArr.join(lastOperatorUsed)} = ${prevOperationResult}`
                        }

                        else if (typeof prevOperationResult === 'string') {
                            errorOccured = true
                            mainDisplay.style.color = errorColor
                            secondDisplay.style.color = errorColor
                            secondDisplay.textContent = prevOperationResult
                        }

                    }

                    // if the last character is a operator already, but we want to change it to somethign else
                    if (mainDisplay.textContent.endsWith(lastOperatorUsed)) {
                        console.log(lastOperatorUsed, mainDisplay.textContent)
                        backSpace()
                    }

                }

                if (!errorOccured) {
                    mainDisplay.textContent += opBtn.textContent
                    lastOperatorUsed = opBtn.textContent
                }

            }

        })
    }
})


function operate(a, b, operator) {
    let floatA = parseFloat(a)
    let floatB = parseFloat(b)

    if (operator === "+") {
        lastOperatorUsed = "+"
        return add(floatA, floatB)
    }
    else if (operator === "-") {
        lastOperatorUsed = "-"
        return subtract(floatA, floatB)
    }
    else if (operator === "×") {
        lastOperatorUsed = "×"
        return multiply(floatA, floatB)
    }
    else if (operator === "÷") {
        lastOperatorUsed = "÷"
        return divide(floatA, floatB)
    }
}


// Math functions
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b !== 0) return a / b;
    else return "Can't divide by 0"
}

function clear() {
    mainDisplay.textContent = ""
    secondDisplay.textContent = ""
    lastOperatorUsed = ""
    errorOccured = false
}

allClearButton.addEventListener('click', clear)

function backSpace() {
    let displayContent = mainDisplay.textContent.split('')
    displayContent.pop()
    mainDisplay.textContent = displayContent.join('')
}

backSpaceButton.addEventListener('click', () => {

    if (mainDisplay.textContent !== '') backSpace()

})