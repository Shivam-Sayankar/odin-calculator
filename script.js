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
const operatorsList = ['+', '-', '×', '÷']

// Number buttons
const numberButtons = document.querySelectorAll('.num-btn')

// Colors
const mainDisplayColor = "#E3E1E9"
const secondDisplayColor = "#E5BAD8"
const errorColor = "#FFB4AB"

// required flags
let lastOperatorUsed = "-"
let errorOccured = false
let equalsToPressed = false


function parseEquation(equation, operator) {
    const operatorIndex = equation.indexOf(operator, 1)
    const a = parseFloat(equation.slice(0, operatorIndex))
    const b = parseFloat(equation.slice(operatorIndex + 1))
    if (
        operatorIndex === -1 ||
        Number.isNaN(b)
    ) {
        return null // if the operator is not found in equation yet 
    }
    return [a, b]
}

function solveMainDisplayEquation(calledByEqualsTo = false) {

    const display = mainDisplay.textContent
    const parsed = parseEquation(display, lastOperatorUsed)

    if (display === '' || lastOperatorUsed === '' || parsed === null) return

    if (parsed !== null) {
        const [a, b] = parsed
        const result = operate(a, b, lastOperatorUsed)

        if (typeof result === 'string') { // error messages
            errorOccured = true
            mainDisplay.style.color = errorColor
            secondDisplay.style.color = errorColor
            secondDisplay.textContent = result
            lastOperatorUsed = ''
        }

        else { // typeof result === 'number'
            mainDisplay.textContent = result
            secondDisplay.textContent = `${a}${lastOperatorUsed}${b} = ${result}`

            mainDisplay.style.color = mainDisplayColor
            secondDisplay.style.color = secondDisplayColor

            if (calledByEqualsTo) {
                equalsToPressed = true
                lastOperatorUsed = ''
            }
        }
    }
}

powerButton.addEventListener('click', solveMainDisplayEquation)

numberButtons.forEach(numBtn => {
    numBtn.addEventListener('click', (e) => {

        if (errorOccured || equalsToPressed) {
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
        opBtn.addEventListener('click', () => {

            console.log("lastOperatorUsed: ", lastOperatorUsed)

            const operator = opBtn.textContent
            const display = mainDisplay.textContent

            if (display === '' && operator === '-') {
                mainDisplay.textContent = '-'
            }

            else if (display === '-') {
                console.log('skip')
                lastOperatorUsed = ''
            }

            else {

                if (lastOperatorUsed !== '') {
                    const parsed = parseEquation(display, lastOperatorUsed)

                    if (parsed !== null) {
                        solveMainDisplayEquation(calledByEqualsTo = false)
                    }

                    else if (parsed === null && display.endsWith(lastOperatorUsed)) {
                        backSpace()
                    }
                }

                if (mainDisplay.textContent !== '' && errorOccured === false) {
                    if (equalsToPressed) mainDisplay.style.color = mainDisplayColor
                    equalsToPressed = false
                    mainDisplay.textContent += operator
                    lastOperatorUsed = operator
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
    if (b !== 0) {
        let ans = (a / b).toFixed(4);
        return parseFloat(ans)
    }
    else return "Can't divide by 0"
}

function clear() {
    mainDisplay.textContent = ""
    secondDisplay.textContent = ""
    mainDisplay.style.color = mainDisplayColor
    secondDisplay.style.color = secondDisplayColor
    lastOperatorUsed = ""
    errorOccured = false
    equalsToPressed = false
}

allClearButton.addEventListener('click', clear)

floatPointButton.addEventListener('click', () => {

    /*
    add . only if
        - display is not empty
        - there is no . in it already
    

    if the first num has it, we should still be able to add a . on the right num


    handling cases

    1. display is blank
    1. theres only 1 number 
    2. theres a number with an operator at the end
    3. there are two numbers
    */

    // determing the case first
    const mainDisplayText = mainDisplay.textContent

    if (mainDisplayText !== '') {

        if (lastOperatorUsed === '') { // no operater used yet
            mainDisplay.textContent += '.'
        }

        else { // some operator was used

            console.log(mainDisplayText.split(lastOperatorUsed))

            // incomplete equation
            if (mainDisplayText.endsWith(lastOperatorUsed)) {
                console.log('do nothing')
            }

            // complete equation with two numbers
            if (
                mainDisplayText.split(lastOperatorUsed).length === 2 &&
                mainDisplayText.split(lastOperatorUsed)[1] !== '' &&
                !mainDisplayText.split(lastOperatorUsed)[1].includes('.')
            ) {
                mainDisplay.textContent += '.'
            }

        }

    }
})

function backSpace() {

    if (errorOccured) {
        secondDisplay.textContent = ''
        errorOccured = false
    }

    mainDisplay.style.color = mainDisplayColor
    let displayContent = mainDisplay.textContent.split('')
    const removed = displayContent.pop()
    mainDisplay.textContent = displayContent.join('')

    if (operatorsList.includes(removed)) {
        lastOperatorUsed = ''
    }
}

backSpaceButton.addEventListener('click', backSpace)

equalsToButton.addEventListener('click', () => {
    /*
    1. solves the main display output
    2. put the solution in the main display
    3. displays in the color of secondary display

    if the display has incomplete equation, then dont proceed

    when = is pressed, it should solve the equation from main display
        - then put it in main display itself, with new color
    
    if = is pressed when the equation is incomplete, then dont do anything
    */

    solveMainDisplayEquation(calledByEqualsTo = true)
})