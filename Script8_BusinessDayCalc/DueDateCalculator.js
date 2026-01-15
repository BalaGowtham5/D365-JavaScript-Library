// Namespace: MyPortfolio.DateScripts
var MyPortfolio = window.MyPortfolio || {};

MyPortfolio.DateScripts = (function () {

    /**
     * Function: calculateDueDate
     * Trigger: OnChange of "Start Date"
     * Purpose: Adds 5 *Business Days* to the Start Date (skipping Sat/Sun)
     * and sets the "Due Date" field.
     */
    function calculateDueDate(executionContext) {
        var formContext = executionContext.getFormContext();
        
        // 1. Get Start Date
        var startDateAttr = formContext.getAttribute("new_startdate");
        var dueDateAttr = formContext.getAttribute("new_duedate");

        if (startDateAttr && startDateAttr.getValue()) {
            var startDate = startDateAttr.getValue();
            var daysToAdd = 5; // We want to add 5 business days
            var count = 0;
            var currentDate = new Date(startDate);

            // 2. Loop to add days, skipping weekends
            while (count < daysToAdd) {
                // Add 1 day
                currentDate.setDate(currentDate.getDate() + 1);
                
                // Get Day of Week (0 = Sunday, 6 = Saturday)
                var dayOfWeek = currentDate.getDay();

                // If it's not Sunday (0) and not Saturday (6), count it
                if (dayOfWeek !== 0 && dayOfWeek !== 6) {
                    count++;
                }
            }

            // 3. Set the calculated value
            if (dueDateAttr) {
                dueDateAttr.setValue(currentDate);
            }
        }
    }

    return {
        calculateDueDate: calculateDueDate
    };

})();