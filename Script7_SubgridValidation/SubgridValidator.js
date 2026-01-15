// Namespace: MyPortfolio.GridScripts
var MyPortfolio = window.MyPortfolio || {};

MyPortfolio.GridScripts = (function () {

    /**
     * Function: validateProjectTasks
     * Trigger: OnSave of the Form
     * Purpose: Checks the "Tasks" subgrid. If there are 0 records, 
     * prevents the user from saving the parent Project record.
     */
    function validateProjectTasks(executionContext) {
        var formContext = executionContext.getFormContext();
        var saveEvent = executionContext.getEventArgs();
        
        // 1. Get the Subgrid Control by Name
        // NOTE: This is the name of the Grid on the FORM, not the logical name of the relationship.
        var gridContext = formContext.getControl("Projects_Tasks_Subgrid");

        if (gridContext) {
            // 2. Get the Grid API
            var grid = gridContext.getGrid();

            // 3. Check if grid is loaded and get count
            if (grid) {
                var totalRows = grid.getTotalRecordCount();

                // 4. Logic: If 0 rows, Stop Save
                if (totalRows === 0) {
                    saveEvent.preventDefault();
                    
                    // Show Error Notification
                    formContext.ui.setFormNotification(
                        "You cannot save this Project without at least one Task.", 
                        "ERROR", 
                        "grid_error_001"
                    );
                } else {
                    // Clear error if valid
                    formContext.ui.clearFormNotification("grid_error_001");
                }
            }
        }
    }

    return {
        validateProjectTasks: validateProjectTasks
    };

})();