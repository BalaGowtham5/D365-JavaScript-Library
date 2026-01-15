// Namespace to prevent conflicts
var MyPortfolio = window.MyPortfolio || {};

MyPortfolio.PhoneScripts = (function () {

    /**
     * Auto-formats a phone number field to (XXX) XXX-XXXX
     * Trigger: OnChange of the Phone Number field
     */
    function formatPhoneNumber(executionContext) {
        var formContext = executionContext.getFormContext();
        
        // LOGICAL NAME: Change 'telephone1' to your specific field name if needed
        var phoneField = formContext.getAttribute("telephone1");

        if (phoneField && phoneField.getValue()) {
            var originalValue = phoneField.getValue();

            // 1. Remove all non-numeric characters using Regex
            var cleanNumber = originalValue.replace(/\D/g, '');

            // 2. Check if we have 10 digits (standard US format)
            if (cleanNumber.length === 10) {
                // 3. Apply formatting: (123) 456-7890
                var formattedNumber = cleanNumber.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
                
                // 4. Update the field value with the formatted string
                phoneField.setValue(formattedNumber);
            } 
            // Optional: You could add an 'else' here to show an error if it's not 10 digits
        }
    }

    return {
        formatPhoneNumber: formatPhoneNumber
    };

})();