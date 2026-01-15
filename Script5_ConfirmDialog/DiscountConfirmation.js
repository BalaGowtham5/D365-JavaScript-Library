// Namespace: MyPortfolio.DialogScripts
var MyPortfolio = window.MyPortfolio || {};

MyPortfolio.DialogScripts = (function () {

    /**
     * Function: checkHighDiscount
     * Trigger: OnChange of "Discount %" field
     * Purpose: If discount > 20%, ask the user to confirm. 
     * If they say "Cancel", reset the field to 0.
     */
    function checkHighDiscount(executionContext) {
        var formContext = executionContext.getFormContext();
        
        // 1. Get the Discount Field Attribute
        var discountField = formContext.getAttribute("new_discountpercent"); // Check your logical name!
        
        if (discountField && discountField.getValue()) {
            var discountValue = discountField.getValue();

            // 2. Check if the value exceeds the threshold (20%)
            if (discountValue > 20) {
                
                // 3. Define the Dialog Options
                var confirmStrings = { 
                    text: "You are applying a discount of " + discountValue + "%. This is unusually high.\n\nAre you sure you want to proceed?", 
                    title: "High Discount Warning",
                    confirmButtonLabel: "Yes, I am sure",
                    cancelButtonLabel: "No, Undo"
                };

                var confirmOptions = { height: 200, width: 450 };

                // 4. Open the Dialog (Xrm.Navigation)
                Xrm.Navigation.openConfirmDialog(confirmStrings, confirmOptions).then(
                    function (success) {
                        if (success.confirmed) {
                            // User clicked "Yes" - Do nothing, let them keep the value.
                            console.log("User confirmed high discount.");
                        } else {
                            // User clicked "No" - Reset the field
                            discountField.setValue(0); // Or set to null
                        }
                    }
                );
            }
        }
    }

    return {
        checkHighDiscount: checkHighDiscount
    };

})();