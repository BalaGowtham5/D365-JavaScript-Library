# 📋 Script 7: Subgrid Validation (Prevent Save)

A **Dynamics 365 Client Script** that interacts with a Subgrid (a list of related records). It prevents the user from saving the main record if the subgrid is empty.

---

### 📖 For Beginners: What does this do?
#### The Analogy
Imagine an online shopping cart.
* **Without Script:** You hit "Checkout" with an empty cart. The system processes a $0.00 order. It creates a blank invoice. This is "bad data."
* **With Script:** You hit "Checkout." The system looks at your list of items. If the count is 0, it blocks you and says: *"You must add at least one item before checking out."*

---

### 🆚 Technical Comparison: Why JavaScript?

Why can't Business Rules check the list of items?

| Component | Can it do this? | Why / Why Not? |
| :--- | :--- | :--- |
| **JavaScript** | ✅ **YES** | **Best Choice.** It accesses the `GridContext` API (`getControl("gridname").getGrid().getTotalRecordCount()`). It can count rows instantly on the client side. |
| **Business Rules** | ❌ **NO** | **Blind to Relationships.** Business Rules operate on *Fields* of the current record. They cannot look at "Child Records" or lists. They have no concept of "Count." |
| **Real-Time Workflows** | ⚠️ **Yes** | You could create a workflow that runs *Before Save*, queries child records, and throws an exception. However, this is server-side (slower) and the error message looks ugly/technical compared to a clean form notification. |

---

### ⚠️ Configuration: What to Change
The tricky part here is finding the **Subgrid Name**. It is NOT the relationship name.

1.  Open the **Form Editor**.
2.  Click on the **Subgrid** (the list of records).
3.  Look at the Properties pane.
4.  Copy the **Name** (it might be something like `Contacts` or `subgrid_new_1`).
5.  Open `SubgridValidator.js` and update **Line 18**:
    ```javascript
    var gridContext = formContext.getControl("YOUR_SUBGRID_NAME_HERE");
    ```

---

### ⚙️ How It Works
1.  **Trigger:** Runs on **OnSave**.
2.  **Access:** It finds the subgrid control on the form.
3.  **Count:** It calls `.getTotalRecordCount()` to see how many rows are in the list.
4.  **Block:** If count is 0, it uses `saveEvent.preventDefault()` to stop the save.

---

### 🚀 Installation & Deployment Guide

#### Step 1: Create the Web Resource
1.  Open **make.powerapps.com** > **Solution**.
2.  **New** > **Web Resource** > Upload `SubgridValidator.js`.
3.  **Save** and **Publish**.

#### Step 2: Attach to the Form
1.  Open the Main Form editor (e.g., Project or Opportunity).
2.  **Add Library:** Add `new_SubgridValidator.js`.
3.  **Add Event Handler:**
    * **Event:** **OnSave**.
    * **Function:** `MyPortfolio.GridScripts.validateProjectTasks`.
    * **Pass execution context:** ✅ **CHECK THIS**.
5.  **Save** and **Publish**.

---
*Created by [Your Name]*