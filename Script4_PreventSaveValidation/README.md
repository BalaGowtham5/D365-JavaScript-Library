# 🛑 Script 4: Prevent Save (Complex Validation)

A **Dynamics 365 Client Script** that intercepts the "Save" event. It checks if the user has provided **either** an Email **or** a Phone number. If both are missing, it **blocks** the save operation and displays an error.

---

### 📖 For Beginners: What does this do?
#### The Analogy
Imagine filling out a paper form at a doctor's office.
* **Without Script:** You hand the empty form to the receptionist. She takes it, walks to the back office, files it, and realizes later you have no phone number. She has to call you back (but can't, because you left no number!).
* **With Script:** The receptionist acts as a "Gatekeeper." You try to hand her the form. She looks at it immediately and says, *"Stop. I cannot accept this until you write down at least one way to contact you."* She physically refuses to take the paper until it's fixed.

---

### 🆚 Technical Comparison: Why JavaScript?

Why is JavaScript the *only* good choice for this specific "Or" condition?

| Component | Can it do this? | Why / Why Not? |
| :--- | :--- | :--- |
| **JavaScript** | ✅ **YES** | **Best Choice.** It runs instantly on the client side. It uses `preventDefault()` to physically stop the save process before data is sent to the server. |
| **Business Rules** | ❌ **NO** | **Logic Loop Issues.** Business Rules struggle with "A **OR** B" logic. You would have to say *"If A is empty, make B required"* AND *"If B is empty, make A required."* This often creates a circular conflict where both fields become required or the red asterisks flicker confusingly. |
| **Plugins (C#)** | ⚠️ **Kind of** | **Bad User Experience.** A Plugin runs *Server-Side*. This means the user clicks Save, waits for the page to load, and *then* gets an error message and the page reloads. It feels slow and "clunky" compared to the instant feedback of JavaScript. |
| **Power Automate** | ❌ **NO** | **Too Late.** Power Automate Flows run *Asynchronously* (after the record is already saved). You cannot use a Flow to prevent a record from being created. |
| **PCF Controls** | ⚠️ **Overkill** | **Too Expensive.** You *could* build a custom PCF control that wraps both fields and handles validation, but that requires hundreds of lines of code and deployment overhead. JavaScript solves this in 10 lines. |

---

### ⚠️ Configuration: What to Change
1.  Open `ContactValidation.js`.
2.  **Lines 16 & 17:** Check your field logical names.
    ```javascript
    var email = formContext.getAttribute("emailaddress1").getValue(); // Default Email
    var phone = formContext.getAttribute("telephone1").getValue();    // Default Phone
    ```

---

### ⚙️ How It Works
1.  **Trigger:** Runs on the **OnSave** event of the form.
2.  **Logic:** It retrieves the values of both fields.
3.  **Action:**
    * If both are null, it calls `executionContext.getEventArgs().preventDefault()`. This is the API command that kills the save operation.
    * It then uses `setFormNotification` to show a bar at the top of the form explaining the error.

---

### 🚀 Installation & Deployment Guide

#### Step 1: Create the Web Resource
1.  Open **make.powerapps.com**.
2.  Navigate to your **Solution**.
3.  Click **New** > **More** > **Web Resource**.
4.  Upload `ContactValidation.js`.
5.  **Name:** `new_ContactValidation.js`.
6.  **Type:** JavaScript (JScript).
7.  Click **Save** and **Publish**.

#### Step 2: Attach to the Form
1.  Open the **Contact** Main Form editor.
2.  Click **Form Properties**.
3.  **Add Library:** Search for `new_ContactValidation.js` and add it.
4.  **Add Event Handler:**
    * **Event:** **OnSave** (Note: This is an OnSave event!).
    * **Function:** `MyPortfolio.ValidationScripts.validateContactMethod`
    * **Pass execution context as first parameter:** **✅ CHECK THIS (Required for preventDefault)**.
5.  **Save** and **Publish** the form.

---
*Created by [Bala Gowtham Narisetty]*