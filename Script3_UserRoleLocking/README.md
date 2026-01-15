# 🔐 Script 3: User Role-Based Field Locking

A **Dynamics 365 Client Script** that identifies the logged-in user's Security Roles and creates "Admin Only" fields. Specifically, it locks the **Credit Limit** field for anyone who is not a "Credit Manager."

---

### 📖 For Beginners: What does this do?
#### The Analogy
Imagine a physical file cabinet.
* **Without Script:** Anyone who can open the drawer can erase and rewrite the "Credit Limit" number.
* **With Script:** The system checks your ID badge. If your badge doesn't say "Manager," the "Credit Limit" box is covered in glass—you can see it, but you can't touch or change it.

#### ❓ Why JavaScript? (vs. Business Rules)
This is a "Deal Breaker" scenario for Business Rules.
**Business Rules are user-agnostic.**
* A Business Rule checks **Data** (e.g., "If Revenue > $1M, make field required").
* A Business Rule **CANNOT** check **Identity** (e.g., "Is the user Bob? Is the user a Manager?").

To change form behavior based on **Who** is logged in, you **must** use JavaScript (`Xrm.Utility.getGlobalContext().userSettings`).

---

### ⚠️ Configuration: What to Change
To make this work in your specific environment, you need to match the **Role Name** and the **Field Name**.

1.  Open `RoleBasedLocking.js`.
2.  **Line 18:** Change the Role Name.
    ```javascript
    var targetRoleName = "System Administrator"; // Easier to test with this!
    ```
    *(Tip: Change this to "System Administrator" for testing. If you are an Admin, the field should stay UNLOCKED. If you change the code to a role you DON'T have, the field will LOCK.)*
3.  **Line 33:** Change the Field Name.
    ```javascript
    var creditField = formContext.getControl("creditlimit");
    ```
    *(Verify the logical name of your currency field).*

---

### ⚙️ How It Works
1.  **Trigger:** Runs **OnLoad** (as soon as the form opens).
2.  **Context:** It calls `Xrm.Utility.getGlobalContext()` to access the "Global Context" (info about the app and user).
3.  **Search:** It loops through `userSettings.roles` (a list of all roles assigned to the current user).
4.  **Logic:**
    * If the "Credit Manager" role is found -> Do nothing (allow editing).
    * If the role is NOT found -> `setDisabled(true)` (Lock the field).

---

### 🚀 Installation & Deployment Guide

#### Step 1: Create the Web Resource
1.  Open **make.powerapps.com**.
2.  Navigate to your **Solution**.
3.  Click **New** > **More** > **Web Resource**.
4.  Upload `RoleBasedLocking.js`.
5.  **Name:** `new_RoleBasedLocking.js`.
6.  **Type:** JavaScript (JScript).
7.  Click **Save** and **Publish**.

#### Step 2: Attach to the Form
1.  Open the **Account** Main Form editor.
2.  Click **Form Properties**.
3.  **Add Library:** Search for `new_RoleBasedLocking.js` and add it.
4.  **Add Event Handler:**
    * **Event:** **OnLoad** (Note: Script 1 & 2 were OnChange, this one is OnLoad!).
    * **Function:** `MyPortfolio.SecurityScripts.lockCreditLimitForNonManagers`
    * **Pass execution context as first parameter:** **✅ CHECK THIS**.
5.  **Save** and **Publish** the form.

---
*Created by [Bala Gowtham Narisetty]*