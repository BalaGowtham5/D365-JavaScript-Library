# 🏙️ Script 2: Auto-Populate City & State (Web API)

A **Dynamics 365 Client Script** that takes a Zip Code entered by the user, searches a database of Zip Codes, and automatically fills in the City and State fields.

---

### 📖 For Beginners: What does this do?
#### The Analogy
Think about checkout pages on Amazon.
* **Without Script:** You type your Zip Code `62704`. Then you have to manually type `Springfield` and `IL`.
* **With Script:** You type `62704` and hit "Tab." The system instantly talks to the database, finds that `62704` belongs to `Springfield, IL`, and fills those boxes for you automatically.

#### ❓ Why JavaScript? (vs. Business Rules)
This is the #1 interview question for Dynamics Developers.
*"Why didn't you use a Business Rule?"*

**The Answer:**
1.  **Business Rules are "Blind":** A Business Rule can only see the data currently on the screen. It **cannot** search your database. It cannot say, *"Go check the Zip Code table and tell me what City matches this number."*
2.  **API Calls:** To fetch data from another table, you need to use the **Xrm.WebApi**. Only JavaScript can make these async calls.

---

### ⚠️ Configuration: What to Change
This script assumes you have a custom table in your system called "Zip Code Master" that holds your data. You likely need to change the table names in the code to match yours.

1.  Open `ZipCodePopulator.js`.
2.  Look for **Line 22 & 23**:
    ```javascript
    var entityName = "new_zipcodemaster"; // The table to search
    var query = "?$select=new_city,new_state&$filter=new_zip eq ...";
    ```
3.  **Update the names:**
    * `new_zipcodemaster` -> Your actual table logical name.
    * `new_city` -> Your column for City.
    * `new_state` -> Your column for State.

---

### ⚙️ How It Works
1.  **Trigger:** Runs **OnChange** of the Zip/Postal Code field.
2.  **Query:** It constructs an OData query: *"Select City and State from the ZipTable where ZipCode equals [User Input]"*.
3.  **Fetch:** It uses `Xrm.WebApi.retrieveMultipleRecords` to ask the server for this data.
4.  **Update:** If a match is found, it uses `.setValue()` to fill the City and State fields on your form.

---

### 🚀 Installation & Deployment Guide

#### Step 1: Create the Web Resource
1.  Open **make.powerapps.com**.
2.  Navigate to your **Solution**.
3.  Click **New** > **More** > **Web Resource**.
4.  Upload `ZipCodePopulator.js`.
5.  **Name:** `new_ZipCodePopulator.js`.
6.  **Type:** JavaScript (JScript).
7.  Click **Save** and **Publish**.

#### Step 2: Attach to the Form
1.  Open the **Account** or **Contact** Main Form editor.
2.  Click **Form Properties**.
3.  **Add Library:** Search for `new_ZipCodePopulator.js` and add it.
4.  **Add Event Handler:**
    * Select the **Address 1: Zip/Postal Code** field (`address1_postalcode`).
    * Event: **OnChange**.
    * **Function:** `MyPortfolio.AddressScripts.populateCityState`
    * **Pass execution context as first parameter:** **✅ CHECK THIS**.
5.  **Save** and **Publish** the form.

---
*Created by [Bala Gowtham Narisetty]*