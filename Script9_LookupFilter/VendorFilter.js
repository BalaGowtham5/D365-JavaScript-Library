// Namespace: MyPortfolio.LookupScripts
var MyPortfolio = window.MyPortfolio || {};

MyPortfolio.LookupScripts = (function () {

    /**
     * Function: configureVendorLookup
     * Trigger: OnLoad of the Form
     * Purpose: Attaches a "PreSearch" event to the Vendor Lookup field.
     * This ensures that every time the user clicks the magnifying glass, 
     * our custom filter is applied instantly.
     */
    function configureVendorLookup(executionContext) {
        var formContext = executionContext.getFormContext();
        
        // 1. Get the Lookup Control
        // NOTE: Ensure this is the actual name of the lookup field on your form
        var vendorControl = formContext.getControl("new_vendorid");

        if (vendorControl) {
            // 2. Add the event listener "addPreSearch"
            // We pass the function 'applyFilter' to run whenever search opens
            vendorControl.addPreSearch(applyFilter);
        }
    }

    /**
     * Function: applyFilter
     * Purpose: Defines the actual FetchXML filter logic.
     */
    function applyFilter(executionContext) {
        var formContext = executionContext.getFormContext();
        
        // 3. Define the FetchXML Filter
        // Logic: Only show Accounts where 'Relationship Type' is 'Vendor' (Value = 2)
        // You can add complex AND/OR logic here that Business Rules can't do.
        var filterXml = "<filter type='and'>" +
                        "<condition attribute='customertypecode' operator='eq' value='2' />" +
                        "</filter>";

        // 4. Inject the filter into the control
        // "account" is the logical name of the entity we are looking up to
        formContext.getControl("new_vendorid").addCustomFilter(filterXml, "account");
    }

    return {
        configureVendorLookup: configureVendorLookup
    };

})();