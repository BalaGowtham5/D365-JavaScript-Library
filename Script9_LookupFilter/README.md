# 🔍 Script 9: Custom Lookup Filtering (`addCustomFilter`)

A **Dynamics 365 Client Script** that intercepts a Lookup field (the magnifying glass search) and forces it to show a specific subset of records. Specifically, it forces an Account Lookup to **only** show records where the Type is "Vendor."

---

### 📖 For Beginners: What does this do?
#### The Analogy
Imagine a menu at a restaurant.
* **Without Script:** The waiter hands you a book with *every* food item they sell—Breakfast, Lunch, Dinner, and Dessert. It's overwhelming.
* **With Script:** You tell the waiter "I'm here for Dinner." He hands you a specialized menu that *only* lists Dinner items. It hides the Pancakes and Ice Cream so you can't accidentally order them.

---

### 🆚 Technical Comparison: Why JavaScript?

Can't we use "Related Records Filtering" in the form editor?

| Component | Can it do this? | Why / Why Not? |
| :--- | :--- | :--- |
| **JavaScript** | ✅ **YES** | **Best Choice.** Using `addCustomFilter`, we can inject **FetchXML**. This allows incredibly complex logic (e.g., "Show Vendors located in NY *OR* CA, created in the last 30 days"). |
| **OOB Filtering** | ⚠️ **Limited** | The standard "Related Records Filtering" only works if there is a direct relationship on the screen to filter by (e.g., "Show Contacts related to *this* Account"). It cannot do hard-coded logic like "Always show only Vendors." |
| **Custom Views** | ⚠️ **Yes** | You could create a System View called "Vendors Only" and set it as default. However, the user can simple click "Change View" and see everything else. JavaScript **locks** the filter so the user *cannot* remove it. |

---

### ⚠️ Configuration: What to Change
1.  Open `VendorFilter.js`.
2.  **Line 18:** Change the lookup field name.
    ```javascript
    var vendorControl = formContext.getControl("new_vendorid");
    ```
3.  **Line 38:** Update the Filter XML conditions.
    * `attribute='customertypecode'` (The field on the Account table).
    * `value='2'` (The value representing "Vendor").

---

### ⚙️ How It Works
1.  **Trigger:** Runs on **OnLoad**.
2.  **Setup:** It calls `addPreSearch`. This tells the system: *"Wait! Before you open the search list, run my function first."*
3.  **Filter:** The function `applyFilter` runs. It creates a snippet of XML.
4.  **Inject:** It calls `addCustomFilter(xml, entity)`. This merges your custom rule with the standard search, strictly limiting the results.

---

### 🚀 Installation & Deployment Guide

#### Step 1: Create the Web Resource
1.  Open **make.powerapps.com** > **Solution**.
2.  **New** > **Web Resource** > Upload `VendorFilter.js`.
3.  **Save** and **Publish**.

#### Step 2: Attach to the Form
1.  Open the Main Form editor.
2.  **Add Library:** Add `new_VendorFilter.js`.
3.  **Add Event Handler:**
    * **Event:** **OnLoad**.
    * **Function:** `MyPortfolio.LookupScripts.configureVendorLookup`.
    * **Pass execution context:** ✅ Check.
4.  **Save** and **Publish**.

---
*Created by [Bala Gowtham Narisetty]*