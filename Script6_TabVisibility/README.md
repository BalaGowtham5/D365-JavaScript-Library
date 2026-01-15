# 👁️ Script 6: Dynamic Tab Visibility

A **Dynamics 365 Client Script** that dynamically Shows or Hides an entire Form Tab based on a dropdown selection.

---

### 📖 For Beginners: What does this do?
#### The Analogy
Imagine a tax form.
* **Without Script:** You see 10 pages of questions. Page 8 is "Farm Income." You don't own a farm, but the page is still there, cluttering your view.
* **With Script:** You check a box on Page 1 that says "Do you own a farm?" -> **No**.
* The script instantly rips Page 8 out of the book. You never have to see it. The form is shorter and cleaner.

---

### 🆚 Technical Comparison: Why JavaScript?

Can't Business Rules hide things?

| Component | Can it do this? | Why / Why Not? |
| :--- | :--- | :--- |
| **JavaScript** | ✅ **YES** | **Best Choice.** JS can target specific UI containers: `formContext.ui.tabs.get("name").setVisible(false)`. It hides the container and everything inside it cleanly. |
| **Business Rules** | ❌ **NO** | **Cannot Target Tabs.** Business Rules can only hide *Fields*. To hide a tab using a Business Rule, you would have to create a rule to hide *every single field* inside that tab. If even one field remains visible (like a spacer or a subgrid), the Tab stays visible. It is messy and hard to maintain. |
| **Security Profiles** | ⚠️ **Kind of** | Field Security Profiles can hide fields from specific *Users*, but they cannot hide fields based on *Data* (e.g., "Hide this because Type = VIP"). |

---

### ⚠️ Configuration: What to Change
You need to find the specific **Name** of the tab you want to hide. The "Display Name" (what you read) is different from the "Name" (ID).

1.  Open the **Form Editor**.
2.  Click on the Tab you want to hide.
3.  Look at the Properties on the right. Copy the **Name** (e.g., `tab_2` or `general_tab`).
4.  Open `TabControl.js` and update **Line 19**:
    ```javascript
    var vipTab = formContext.ui.tabs.get("YOUR_TAB_NAME_HERE");
    ```

---

### ⚙️ How It Works
1.  **Trigger:** Runs on **OnLoad** (to set state when opening) AND **OnChange** (to update if user changes the type).
2.  **Get:** Retrieves the Dropdown value.
3.  **Set:** Uses `tab.setVisible(boolean)` to show or hide the layout container.

---

### 🚀 Installation & Deployment Guide

#### Step 1: Create the Web Resource
1.  Open **make.powerapps.com** > **Solution**.
2.  **New** > **Web Resource** > Upload `TabControl.js`.
3.  **Save** and **Publish**.

#### Step 2: Attach to the Form (Two Places!)
We need this logic to run when you **open** the form AND when you **change** the field.

1.  Open the **Account** Main Form editor.
2.  **Add Library:** Add `new_TabControl.js`.
3.  **Event 1: Form OnLoad:**
    * Click "Form Properties" (top of designer).
    * Events Tab > OnLoad > Add.
    * Function: `MyPortfolio.UIScripts.toggleVIPTab`.
    * **Pass execution context:** ✅ Check.
4.  **Event 2: Field OnChange:**
    * Select the **Customer Type** field.
    * Events Tab > OnChange > Add.
    * Function: `MyPortfolio.UIScripts.toggleVIPTab`.
    * **Pass execution context:** ✅ Check.
5.  **Save** and **Publish**.

---
*Created by [Bala Gowtham Narisetty]*