# 📅 Script 8: Business Day Calculation (Skip Weekends)

A **Dynamics 365 Client Script** that calculates a "Due Date" based on a "Start Date." Crucially, it calculates **Business Days** only, automatically skipping Saturdays and Sundays.

---

### 📖 For Beginners: What does this do?
#### The Analogy
Imagine you promise a client: *"We will finish this in 3 days."*
* **Scenario A (Monday):** You start Monday. Finish Tuesday, Wednesday, Thursday. Done.
* **Scenario B (Friday):** You start Friday.
    * **Without Script:** The system just adds 3 days -> Saturday, Sunday, Monday. It expects you to work on the weekend!
    * **With Script:** It knows Saturday and Sunday don't count. It counts: Friday (1), Monday (2), Tuesday (3). The Due Date is Tuesday.

---

### 🆚 Technical Comparison: Why JavaScript?

Can't "Calculated Fields" do this?

| Component | Can it do this? | Why / Why Not? |
| :--- | :--- | :--- |
| **JavaScript** | ✅ **YES** | **Best Choice.** We can write a simple `while` loop to check `date.getDay()`. If it equals 6 (Sat) or 0 (Sun), we simply don't count it. |
| **Calculated Fields** | ❌ **NO** | **Dumb Math.** Calculated fields can do `ADDDAYS(5)`, but they cannot check the calendar. They treat every day as a workday. |
| **Power Automate** | ⚠️ **Yes** | You can do this in a Flow, but the user won't see the updated date until *after* they save and refresh. JavaScript updates it instantly on the screen. |

---

### ⚠️ Configuration: What to Change
1.  Open `DueDateCalculator.js`.
2.  **Line 16:** Change field names.
    ```javascript
    var startDateAttr = formContext.getAttribute("new_startdate");
    var dueDateAttr = formContext.getAttribute("new_duedate");
    ```
3.  **Line 20:** Change the duration.
    ```javascript
    var daysToAdd = 5; // Change this to 10, 14, etc.
    ```

---

### ⚙️ How It Works
1.  **Trigger:** Runs on **OnChange** of the Start Date.
2.  **Loop:** It starts a loop that runs until we have added the required number of *working* days.
3.  **Check:** Inside the loop, it checks `currentDate.getDay()`.
    * If 0 (Sunday) or 6 (Saturday), it ignores the counter.
    * If 1-5 (Mon-Fri), it increments the counter.
4.  **Set:** Updates the Due Date field.

---

### 🚀 Installation & Deployment Guide

#### Step 1: Create the Web Resource
1.  Open **make.powerapps.com** > **Solution**.
2.  **New** > **Web Resource** > Upload `DueDateCalculator.js`.
3.  **Save** and **Publish**.

#### Step 2: Attach to the Form
1.  Open the Main Form editor.
2.  **Add Library:** Add `new_DueDateCalculator.js`.
3.  **Add Event Handler:**
    * **Control:** Start Date Field.
    * **Event:** **OnChange**.
    * **Function:** `MyPortfolio.DateScripts.calculateDueDate`.
    * **Pass execution context:** ✅ Check.
4.  **Save** and **Publish**.

---
*Created by [Bala Gowtham Narisetty]*