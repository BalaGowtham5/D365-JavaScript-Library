// Namespace: MyPortfolio.ProcessScripts
var MyPortfolio = window.MyPortfolio || {};

MyPortfolio.ProcessScripts = (function () {

    /**
     * Function: onLoad
     * Trigger: Form OnLoad
     * Purpose: Registers the event listener for the Process Flow.
     * We cannot attach to BPF clicks directly in the UI, so we must do it here.
     */
    function onLoad(executionContext) {
        var formContext = executionContext.getFormContext();
        
        // Register our custom function to run whenever the "Stage" changes
        formContext.data.process.addOnStageChange(handleStageChange);
    }

    /**
     * Function: handleStageChange
     * Purpose: Checks logic before allowing the user to move to the Next Stage.
     */
    function handleStageChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var eventArgs = executionContext.getEventArgs();
        
        // 1. Check which direction the user is moving (Next or Previous)
        // Direction 0 = Previous, 1 = Next
        if (eventArgs.getDirection() === 0) {
            return; // Allow moving back freely
        }

        // 2. Get the Active Stage Name
        var activeStage = formContext.data.process.getActiveStage();
        var stageName = activeStage.getName();

        // 3. Logic: If we are in "Qualify" stage, enforce rules
        if (stageName === "Qualify") {
            
            var budgetField = formContext.getAttribute("budgetamount");
            var budget = budgetField ? budgetField.getValue() : 0;

            // Rule: Cannot move to 'Develop' if Budget is less than $5,000
            if (budget < 5000) {
                
                // 4. BLOCK the movement
                eventArgs.preventDefault();

                // 5. Alert the user
                var alertStrings = { text: "You cannot advance to the Develop stage because the Budget is under $5,000." };
                var alertOptions = { height: 120, width: 260 };
                Xrm.Navigation.openAlertDialog(alertStrings, alertOptions);
            }
        }
    }

    return {
        onLoad: onLoad
    };

})();