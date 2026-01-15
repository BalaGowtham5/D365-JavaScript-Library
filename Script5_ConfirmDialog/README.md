# 💬 Script 5: Interactive Confirmation Dialog

A **Dynamics 365 Client Script** that interrupts the user workflow with a "Yes/No" pop-up box. Specifically, if a user enters a **Discount > 20%**, the system asks them to confirm it. If they click "No," the system automatically reverts the change.

---

### 📖 For Beginners: What does this do?
#### The Analogy
* **Without Script:** A sales rep accidentally types "50%" discount instead of "5%". The system accepts it quietly. The company loses money.
* **With Business Rule:** You can make the field turn red and block the save. But what if the 50% discount is *intentional* for a VIP client? You blocked a valid deal.
* **With This Script:** It acts like a helper looking over your shoulder. *"Whoa, 50%? That's really high. Are you sure?"*
    * If you say "Yes," it lets you proceed.
    * If you say "Oops, No," it fixes the typo for you.

---

### 🆚 Technical Comparison: Why JavaScript?

Why can't we just use the standard tools for a "Are you sure?" prompt?

| Component | Can it do this? | Why / Why Not? |
| :--- | :--- | :--- |
| **JavaScript** | ✅ **YES** | **Best Choice.** Uses `Xrm.Navigation.openConfirmDialog` to show a modal pop-up. It can execute different logic based on whether the user clicks "Confirm" or "Cancel." |
| **Business Rules** | ❌ **NO** | **One Way Only.** Business Rules are binary. They can either *Allow* data or *Show Error* (Block). They cannot offer a "Proceed with Caution" or "Soft Warning" option. |
| **Power Automate** | ❌ **NO** | **No UI.** Flows run in the background. They cannot pop up a window on the user's screen while they are typing. |
| **Canvas Apps** | ⚠️ **Yes** | If you are building a completely custom Canvas App, you can build pop-ups easily. But for **Model-Driven Apps** (standard CRM), you need JavaScript for this. |

---

### ⚠️ Configuration: What to Change
1.  Open `DiscountConfirmation.js`.
2.  **Line 16:** Check your field logical name.
    ```javascript
    var discountField = formContext.getAttribute("new_discountpercent");
    ```
    *(Note: The standard "Discount" field in CRM is usually Currency. If you are using Percentage, ensure you are targeting the right field).*

---

### ⚙️ How It Works
1.  **Trigger:** Runs on the **OnChange** event of the Discount field.
2.  **Check:** Verifies if the value is greater than 20.
3.  **Dialog:** calls `Xrm.Navigation.openConfirmDialog`. This pauses the script and waits for user input.
4.  **Promise:**
    * If `success.confirmed` is true (User clicked Yes) -> Do nothing.
    * If `success.confirmed` is false (User clicked No) -> `setValue(0)`.

---

### 🚀 Installation & Deployment Guide

#### Step 1: Create the Web Resource
1.  Open **make.powerapps.com**.
2.  Navigate to your **Solution**.
3.  Click **New** > **More** > **Web Resource**.
4.  Upload `DiscountConfirmation.js`.
5.  **Name:** `new_DiscountConfirmation.js`.
6.  **Type:** JavaScript (JScript).
7.  Click **Save** and **Publish**.

#### Step 2: Attach to the Form
1.  Open the **Opportunity** or **Quote** Main Form editor.
2.  Click **Form Properties**.
3.  **Add Library:** Search for `new_DiscountConfirmation.js` and add it.
4.  **Add Event Handler:**
    * **Control:** Select your **Discount** field.
    * **Event:** **OnChange**.
    * **Function:** `MyPortfolio.DialogScripts.checkHighDiscount`
    * **Pass execution context as first parameter:** **✅ CHECK THIS**.
5.  **Save** and **Publish** the form.

---
*Created by [Bala Gowtham Narisetty]*