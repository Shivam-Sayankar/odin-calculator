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
const negateButton = document.querySelector('#negate-btn')

// Operators
const divideButton = document.querySelector('#div-btn')
const multiplyButton = document.querySelector('#multiply-btn')
const subtractButton = document.querySelector('#subtract-btn')
const addButton = document.querySelector('#add-btn')
const operatorsList = ['+', '-', '×', '÷', '^']

// Number buttons
const numberButtons = document.querySelectorAll('.num-btn')

// Colors
const mainDisplayColor = "#E3E1E9"
const secondDisplayColor = "#E5BAD8"
const errorColor = "#FFB4AB"

// required flags
let lastOperatorUsed = ''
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
        }

        if (calledByEqualsTo) {
            equalsToPressed = true
            lastOperatorUsed = ''
        }
    }
}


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
    if (opBtn.textContent !== '±') {
        opBtn.addEventListener('click', () => {

            console.log("lastOperatorUsed: ", lastOperatorUsed)

            const operator = opBtn.textContent.trim() === 'Xn' ? '^' : opBtn.textContent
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

negateButton.addEventListener('click', () => {
    let display = mainDisplay.textContent

    // doesnt work with empty string
    if (display !== '') {

        if (lastOperatorUsed === '') {

            // single number
            if (display.startsWith('-')) {
                mainDisplay.textContent = display.slice(1) // index 1 to end
            }

            else {
                mainDisplay.textContent = `-${display}`
            }
        }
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
    else if (operator === '^') {
        lastOperatorUsed = '^'
        return power(a, b)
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

function power(a, b) {
    if (a === 0 && b === 0) {
        return "0^0 is ambiguous"
    }
    else if (a === 0 && b < 0) {
        return "Can't divide by 0"
    }
    else if (a < 0 && Number.isInteger(b) === false) {
        return "Keep it real"
    }
    else {
        return Math.pow(a, b)
    }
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

function backSpace() {

    if (errorOccured) {
        clear()
        return
    }

    mainDisplay.style.color = mainDisplayColor
    let displayContent = mainDisplay.textContent.split('')
    const removed = displayContent.pop()
    mainDisplay.textContent = displayContent.join('')

    if (operatorsList.includes(removed)) {
        lastOperatorUsed = ''
    }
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
    2. display just has a negative sign
    3. theres only 1 number 
    4. theres a number with an operator at the end
    5. there are two numbers
    */

    const display = mainDisplay.textContent
    let currentNum = ''

    if (display === '') {
        mainDisplay.textContent = '0.'
    }

    else if (display === '-') {
        mainDisplay.textContent = '-0.'
    }

    // display has some content
    else if (!errorOccured) {

        // no operator used -> just one number present
        if (lastOperatorUsed === '') {
            currentNum = display
        }

        else { // some operator was used
            const displayEqArr = display.split(lastOperatorUsed)
            currentNum = displayEqArr[displayEqArr.length - 1]
        }

        // start of 2nd number
        if (operatorsList.includes(display.slice(-1))) {
            mainDisplay.textContent += '0.'
        }

        else if (currentNum.includes('.') === false) {
            mainDisplay.textContent += '.'
        }
    }
})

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

document.addEventListener('keydown', (e) => {
    const key = e.key
    let targetButton = null
    console.log(key)

    function simulateClick(button) {
        button.classList.add('js-active')
        button.click()
        button.classList.remove('js-active')
    }


    if (key === 'c' || key === 'Escape') targetButton = allClearButton
    else if (key === '^') targetButton = powerButton
    else if (key === 'n') targetButton = negateButton
    else if (key === '/') targetButton = divideButton
    else if (key === '*') targetButton = multiplyButton
    else if (key === '-') targetButton = subtractButton
    else if (key === '+') targetButton = addButton
    else if (key === '.') targetButton = floatPointButton
    else if (key === 'Backspace') targetButton = backSpaceButton
    else if (key === '=' || key === 'Enter') targetButton = equalsToButton

    else if (Number.isNaN(key) === false) {
        const digitButton = document.querySelector(`#num-${key}`)
        targetButton = digitButton
    }

    if (targetButton) {
        simulateClick(targetButton)
    }
})