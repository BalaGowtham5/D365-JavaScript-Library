// Namespace: MyPortfolio.AddressScripts
var MyPortfolio = window.MyPortfolio || {};

MyPortfolio.AddressScripts = (function () {

    /**
     * Function: populateCityState
     * Trigger: OnChange of 'Zip Code' (address1_postalcode)
     * Purpose: Queries a custom "Zip Code Master" table and auto-fills City/State.
     */
    function populateCityState(executionContext) {
        var formContext = executionContext.getFormContext();
        
        // 1. Get the Zip Code entered by the user
        var zipField = formContext.getAttribute("address1_postalcode");
        
        if (zipField && zipField.getValue()) {
            var zipCode = zipField.getValue();

            // 2. Define the Query
            // We are looking for a record in the 'new_zipcodemaster' table 
            // where 'new_zip' equals the user's input.
            var entityName = "new_zipcodemaster";
            var query = "?$select=new_city,new_state&$filter=new_zip eq '" + zipCode + "'";

            // 3. Execute Async Web API Call
            Xrm.WebApi.retrieveMultipleRecords(entityName, query).then(
                function success(result) {
                    if (result.entities.length > 0) {
                        // 4. Record found! Get the data.
                        var city = result.entities[0]["new_city"];
                        var state = result.entities[0]["new_state"];

                        // 5. Set the values on the current form
                        formContext.getAttribute("address1_city").setValue(city);
                        formContext.getAttribute("address1_stateorprovince").setValue(state);
                    } else {
                        // Optional: Alert if Zip Code not found in master DB
                        console.log("Zip code not found in master database.");
                    }
                },
                function error(error) {
                    console.log("Error fetching Zip Code: " + error.message);
                }
            );
        }
    }

    return {
        populateCityState: populateCityState
    };

})();