// Namespace: MyPortfolio.ValidationScripts
var MyPortfolio = window.MyPortfolio || {};

MyPortfolio.ValidationScripts = (function () {

    /**
     * Function: validateContactMethod
     * Trigger: OnSave of the Form
     * Purpose: Ensures at least one contact method (Email OR Phone) is provided.
     * If both are missing, it STOPS the save operation.
     */
    function validateContactMethod(executionContext) {
        var formContext = executionContext.getFormContext();
        var saveEvent = executionContext.getEventArgs();
        
        // 1. Get the values of the two fields
        var email = formContext.getAttribute("emailaddress1").getValue();
        var phone = formContext.getAttribute("telephone1").getValue();

        // 2. Check if BOTH are empty
        if (!email && !phone) {
            
            // 3. CRITICAL: Stop the Save Event
            saveEvent.preventDefault();

            // 4. Show a Form-Level Error Notification (Top of the page)
            formContext.ui.setFormNotification(
                "You must provide at least one contact method (Email or Phone) to save this record.", 
                "ERROR", 
                "contact_method_missing_error"
            );

            // Optional: Highlight the fields as well
            formContext.getControl("emailaddress1").setNotification("Required if Phone is empty.");
            formContext.getControl("telephone1").setNotification("Required if Email is empty.");

        } else {
            // 5. Clean up: Remove errors if validation passes
            formContext.ui.clearFormNotification("contact_method_missing_error");
            formContext.getControl("emailaddress1").clearNotification();
            formContext.getControl("telephone1").clearNotification();
        }
    }

    return {
        validateContactMethod: validateContactMethod
    };

})();