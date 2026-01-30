document.addEventListener('DOMContentLoaded', function() {
    const cardInput = document.getElementById('cardInput');
    const cardNumber = document.getElementById('cardNumber');
    const validateBtn = document.getElementById('validateBtn');
    const message = document.getElementById('message');
    const card = document.getElementById('card');

    // Function to format card number
    function formatCardNumber(value) {
        // Remove all non-digits
        const digits = value.replace(/\D/g, '');
        // Add spaces every 4 digits
        return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
    }

    // Luhn algorithm for card validation
    function luhnCheck(cardNumber) {
        const digits = cardNumber.replace(/\s/g, '').split('').reverse();
        let sum = 0;
        for (let i = 0; i < digits.length; i++) {
            let digit = parseInt(digits[i]);
            if (i % 2 === 1) {
                digit *= 2;
                if (digit > 9) digit -= 9;
            }
            sum += digit;
        }
        return sum % 10 === 0;
    }

    // Update card number display
    cardInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\s/g, ''); // Remove spaces for processing
        // Format input with spaces
        const formattedInput = formatCardNumber(value);
        e.target.value = formattedInput;

        // Update card display one by one
        const digits = value.split('');
        let display = '#### #### #### ####'.split('');
        for (let i = 0; i < digits.length && i < 16; i++) {
            display[i + Math.floor(i / 4)] = digits[i];
        }
        cardNumber.textContent = display.join('');

        const cardType = getCardType(value);
        cardTypeDisplay.textContent = cardType || 'CARD TYPE';
        // Add typing animation class
        cardNumber.classList.add('typing');
        setTimeout(() => cardNumber.classList.remove('typing'), 300);
    });

    // Validate card
    validateBtn.addEventListener('click', function() {
        const cardNum = cardInput.value.replace(/\s/g, '');
        if (cardNum.length < 13 || cardNum.length > 19) {
            message.textContent = 'Invalid card number length';
            card.classList.remove('valid', 'invalid');
            card.classList.add('invalid');
            return;
        }
        const isValid = luhnCheck(cardNum);
        card.classList.remove('valid', 'invalid');
        if (isValid) {
            card.classList.add('valid');
            message.textContent = 'Valid card number!';
        } else {
            card.classList.add('invalid');
            message.textContent = 'Invalid card number!';
        }
    });
});
