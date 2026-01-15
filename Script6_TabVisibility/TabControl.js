// Namespace: MyPortfolio.UIScripts
var MyPortfolio = window.MyPortfolio || {};

MyPortfolio.UIScripts = (function () {

    /**
     * Function: toggleVIPTab
     * Trigger: OnChange of "Customer Type" (customertypecode) & OnLoad
     * Purpose: If Customer Type is "VIP" (Value = 1), show the "VIP Details" tab.
     * Otherwise, hide the entire tab to keep the form clean.
     */
    function toggleVIPTab(executionContext) {
        var formContext = executionContext.getFormContext();
        
        // 1. Get the OptionSet Value
        // Note: Replace 'customertypecode' with your dropdown field
        var typeField = formContext.getAttribute("customertypecode");
        
        // 2. Define the Tab Name (Found in Form Editor properties)
        var vipTab = formContext.ui.tabs.get("tab_vip_details");

        if (typeField && vipTab) {
            var selectedValue = typeField.getValue();

            // 3. Logic: Check if value is 1 (Example ID for VIP)
            if (selectedValue === 1) {
                // Show the tab
                vipTab.setVisible(true);
            } else {
                // Hide the tab
                vipTab.setVisible(false);
            }
        }
    }

    return {
        toggleVIPTab: toggleVIPTab
    };

})();