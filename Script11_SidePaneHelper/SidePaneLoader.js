// Namespace: MyPortfolio.ModernUIScripts
var MyPortfolio = window.MyPortfolio || {};

MyPortfolio.ModernUIScripts = (function () {

    /**
     * Function: openContactInSidePane
     * Trigger: OnChange of "Primary Contact"
     * Purpose: When a contact is selected, it opens that Contact record 
     * in a split-screen Side Pane. This allows the user to see phone/email 
     * details without navigating away from the current form.
     */
    function openContactInSidePane(executionContext) {
        var formContext = executionContext.getFormContext();
        
        // 1. Get the Lookup Value (Primary Contact)
        var contactField = formContext.getAttribute("primarycontactid");
        
        if (contactField && contactField.getValue()) {
            var lookupValue = contactField.getValue();
            var contactId = lookupValue[0].id;
            var contactName = lookupValue[0].name;

            // 2. Check if Side Panes are supported (Modern Apps only)
            if (Xrm.App.sidePanes) {
                
                // 3. Define the Pane Configuration
                var paneOptions = {
                    title: "Quick View: " + contactName,
                    imageSrc: "", // Optional: Add an icon URL here
                    paneId: "ContactDetailsPane", // Unique ID prevents opening duplicates
                    canClose: true,
                    width: 400
                };

                // 4. Define what to load inside the pane
                var targetInput = {
                    pageType: "entityrecord",
                    entityName: "contact",
                    entityId: contactId
                };

                // 5. Create and Open the Pane
                Xrm.App.sidePanes.createPane(paneOptions).then(function (pane) {
                    pane.navigate(targetInput);
                });

            } else {
                console.log("Side Panes are not supported in this interface.");
            }
        }
    }

    return {
        openContactInSidePane: openContactInSidePane
    };

})();