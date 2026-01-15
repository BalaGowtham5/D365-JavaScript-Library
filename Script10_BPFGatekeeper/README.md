# 🚦 Script 10: Business Process Flow (BPF) Gatekeeper

A **Dynamics 365 Client Script** that "hooks" into the Business Process Flow ribbon (the progress bar at the top of the form). It listens for the "Next Stage" click and **blocks** the user from advancing if specific criteria are not met.

---

### 📖 For Beginners: What does this do?
#### The Analogy
Imagine a toll booth on a highway.
* **Without Script:** The gate is broken. Cars (Users) can drive through from "Stage 1" to "Stage 2" without paying, even if their data is incomplete.
* **With Script:** You install a smart camera. When a car tries to drive through, the camera checks if they paid the toll (Is Budget > $5000?). If not, the gate refuses to open and a siren goes off.

---

### 🆚 Technical Comparison: Why JavaScript?

Can't we just mark the "Budget" field as "Required" in the BPF designer?

| Component | Can it do this? | Why / Why Not? |
| :--- | :--- | :--- |
| **JavaScript** | ✅ **YES** | **Best Choice.** It uses `addOnStageChange` to run logic *exactly* when the user clicks "Next." It allows for complex logic (e.g., "Budget must be > 5000", not just "Budget must contain data"). |
| **BPF Designer** | ⚠️ **Basic** | You can make a specific step "Required." This stops the user if the field is *empty*. However, it cannot stop the user if the field has data but the data is *too low* (e.g., $10). It only checks for existence, not value. |
| **Real-time Workflow** | ❌ **No** | Workflows run on *Save*, not on *Stage Change*. A user could save the record and move to the next stage before the workflow has a chance to yell at them. |

---

### ⚠️ Configuration: What to Change
1.  Open `BPFValidator.js`.
2.  **Line 35:** Check your Stage Name.
    ```javascript
    if (stageName === "Qualify") // Ensure this matches the exact text on your bar
    ```
3.  **Line 37:** Check your Field Name.
    ```javascript
    var budgetField = formContext.getAttribute("budgetamount");
    ```

---

### ⚙️ How It Works
1.  **Trigger:** The script runs **OnLoad**.
2.  **Register:** Inside OnLoad, it runs `formContext.data.process.addOnStageChange(...)`. This is like setting a trap that waits for the button click.
3.  **Listen:** When the user clicks "Next Stage", the function fires.
4.  **Block:** It checks `eventArgs.getDirection()`. If it's "Next" (1), it checks the budget. If the budget is low, it calls `eventArgs.preventDefault()` to physically stop the UI from moving.

---

### 🚀 Installation & Deployment Guide

#### Step 1: Create the Web Resource
1.  Open **make.powerapps.com** > **Solution**.
2.  **New** > **Web Resource** > Upload `BPFValidator.js`.
3.  **Save** and **Publish**.

#### Step 2: Attach to the Form
1.  Open the **Opportunity** Main Form editor.
2.  **Add Library:** Add `new_BPFValidator.js`.
3.  **Add Event Handler:**
    * **Event:** **OnLoad**.
    * **Function:** `MyPortfolio.ProcessScripts.onLoad`.
    * **Pass execution context:** ✅ **CHECK THIS**.
4.  **Save** and **Publish**.

---
*Created by [Bala Gowtham Narisetty]*