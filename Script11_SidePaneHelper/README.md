# 📱 Script 11: Side Panes (Modern Split-Screen)

A **Dynamics 365 Client Script** that utilizes the modern `Xrm.App.sidePanes` API. When a user selects a related record (like a Contact), this script automatically opens that record in a right-hand sidebar.

---

### 📖 For Beginners: What does this do?
#### The Analogy
* **Without Script:** You are on an Account page. You see the Primary Contact is "Alice." You need her phone number. You click "Alice." The screen flashes white, loads Alice's page, and you lose your place on the Account page. To go back, you have to click the "Back" button and wait for the Account to reload.
* **With Script:** You select "Alice." Immediately, a panel slides out from the right side of the screen showing Alice's phone number. The Account page stays open on the left. You can copy-paste the number and then close the panel.

---

### 🆚 Technical Comparison: Why JavaScript?

Can't "Quick View Forms" do this?

| Component | Can it do this? | Why / Why Not? |
| :--- | :--- | :--- |
| **JavaScript** | ✅ **YES** | **Best Choice.** The `Xrm.App.sidePanes` API gives you a fully interactive form. You can edit the contact, save it, and even run other scripts inside that sidebar. |
| **Quick View Forms** | ⚠️ **ReadOnly** | You can embed a "Quick View" on the form to *see* data (like Email/Phone). However, Quick Views are **Read Only**. You cannot edit the contact's email address from a Quick View. You also have to pre-define exactly which fields are shown. |
| **Business Rules** | ❌ **NO** | Business rules only affect fields on the current form. They cannot open windows, tabs, or side panels. |

---

### ⚠️ Configuration: What to Change
1.  Open `SidePaneLoader.js`.
2.  **Line 16:** Check your lookup field name.
    ```javascript
    var contactField = formContext.getAttribute("primarycontactid");
    ```
    *(If you are using this on an Opportunity to show the Account, change this to `parentaccountid` and update Line 40 to `entityName: "account"`).*

---

### ⚙️ How It Works
1.  **Trigger:** Runs on **OnChange** of the Lookup field.
2.  **Check:** Verifies if the interface supports Side Panes (Model-Driven Apps Only).
3.  **Config:** Sets up the pane properties (Width: 400px, Title, etc.).
4.  **Navigate:** Uses `pane.navigate` to load the specific Entity Record into the new window frame.

---

### 🚀 Installation & Deployment Guide

#### Step 1: Create the Web Resource
1.  Open **make.powerapps.com** > **Solution**.
2.  **New** > **Web Resource** > Upload `SidePaneLoader.js`.
3.  **Save** and **Publish**.

#### Step 2: Attach to the Form
1.  Open the **Account** Main Form editor.
2.  **Add Library:** Add `new_SidePaneLoader.js`.
3.  **Add Event Handler:**
    * **Control:** **Primary Contact** Lookup.
    * **Event:** **OnChange**.
    * **Function:** `MyPortfolio.ModernUIScripts.openContactInSidePane`.
    * **Pass execution context:** ✅ **CHECK THIS**.
4.  **Save** and **Publish**.

---
*Created by [Bala Gowtham Narisetty]*