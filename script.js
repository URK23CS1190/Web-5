 function calculate(operation) {
        // Get the values from the input fields
        const num1 = parseFloat(document.getElementById('num1').value);
        const num2 = parseFloat(document.getElementById('num2').value);
        const resultElement = document.getElementById('result');
        let result = '';

        // Check if inputs are valid numbers
        if (isNaN(num1) || isNaN(num2)) {
            resultElement.textContent = 'Please enter valid numbers.';
            return;
        }

        // Perform the calculation based on the operation
        switch (operation) {
            case 'add':
                result = num1 + num2;
                break;
            case 'subtract':
                result = num1 - num2;
                break;
            case 'multiply':
                result = num1 * num2;
                break;
            case 'divide':
                // Check for division by zero
                if (num2 === 0) {
                    result = 'Error: Cannot divide by zero!';
                } else {
                    result = num1 / num2;
                }
                break;
            default:
                result = 'Invalid operation';
        }

        // Display the result, rounding to 2 decimal places for non-error results
        if (typeof result === 'number') {
             resultElement.textContent = result.toFixed(2);
        } else {
             resultElement.textContent = result;
        }
    }

    function clearInputs() {
        document.getElementById('num1').value = '';
        document.getElementById('num2').value = '';
        document.getElementById('result').textContent = '';
    }