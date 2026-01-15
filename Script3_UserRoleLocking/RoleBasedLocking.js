// Namespace: MyPortfolio.SecurityScripts
var MyPortfolio = window.MyPortfolio || {};

MyPortfolio.SecurityScripts = (function () {

    /**
     * Function: lockCreditLimitForNonManagers
     * Trigger: OnLoad of the Form
     * Purpose: Checks if the user has the "Credit Manager" role. 
     * If NOT, it locks (disables) the Credit Limit field.
     */
    function lockCreditLimitForNonManagers(executionContext) {
        var formContext = executionContext.getFormContext();
        var globalContext = Xrm.Utility.getGlobalContext();
        
        // 1. Define the Role Name we are looking for
        // NOTE: In a real scenario, it is safer to use the Role GUID, 
        // but Name is easier for this portfolio demo.
        var targetRoleName = "Credit Manager";
        
        // 2. Get the current user's roles
        var userRoles = globalContext.userSettings.roles;
        var hasRole = false;

        // 3. Loop through roles to find a match
        userRoles.forEach(function (role) {
            if (role.name === targetRoleName) {
                hasRole = true;
            }
        });

        // 4. If user does NOT have the role, lock the field
        if (!hasRole) {
            var creditField = formContext.getControl("creditlimit");
            
            if (creditField) {
                creditField.setDisabled(true); // Lock the field
                
                // Optional: Add a notification explaining why it's locked
                // formContext.ui.setFormNotification("You do not have permission to edit Credit Limit.", "INFO", "credit_limit_msg");
            }
        }
    }

    return {
        lockCreditLimitForNonManagers: lockCreditLimitForNonManagers
    };

})();