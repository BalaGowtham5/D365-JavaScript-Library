# 📞 Script 1: Auto-Format Phone Number

A **Dynamics 365 Client Script (JavaScript)** that automatically cleans and formats phone numbers to a standard US format `(XXX) XXX-XXXX` as the user types.

---

### 📖 For Beginners: What does this do?
#### The Analogy
Imagine writing a messy phone number like `555.123.4567` or `5551234567` on a form.
* **Without Script:** The system saves it exactly as messy as you typed it. Reporting becomes hard, and calling integrations fail.
* **With Script:** It acts like "Auto-Correct." As soon as you click away from the field, the script wakes up, erases the messy version, and rewrites it neatly as `(555) 123-4567`.

#### ❓ Why JavaScript? (vs. Business Rules)
You might ask, *"Can't we just use a standard Business Rule for this?"*
**No, and here is why:**
1.  **Regex Capability:** Business Rules cannot look for patterns (like "start with 3 digits, then a dash"). They are "blind" to text formatting. JavaScript uses **Regex** (Regular Expressions) to smartly identify and manipulate text patterns.
2.  **String Manipulation:** Business Rules cannot strip characters out (e.g., removing a dash `-` or a dot `.`). They can only copy whole values. JavaScript can surgically remove unwanted characters and insert parentheses where needed.

---

### ⚠️ Configuration: What to Change
Before you upload this script, you might need to change **one word** in the code to match your specific system.

1.  Open `PhoneFormatter.js` in a text editor (like Notepad or VS Code).
2.  Look for **Line 14**:
    ```javascript
    var phoneField = formContext.getAttribute("telephone1");
    ```
3.  **Check your Field Name:**
    * If you are attaching this to the **"Main Phone"**, keep it as `"telephone1"`.
    * If you are attaching this to **"Mobile Phone"**, change it to `"mobilephone"`.
    * If you are using a custom field, change it to `"new_myphonefield"`.

---

### ⚙️ How It Works
1.  **Trigger:** Runs on the **OnChange** event (when the user leaves the field).
2.  **Clean:** It strips out dashes, dots, and spaces, keeping only numbers.
3.  **Check:** It verifies if there are exactly 10 digits.
4.  **Format:** It rearranges the numbers into the standard `(XXX) XXX-XXXX` pattern.
5.  **Update:** It pushes the clean value back into the field immediately.

---

### 🚀 Installation & Deployment Guide

JavaScript in Dynamics 365 is deployed as a **Web Resource**.

#### Step 1: Create the Web Resource
1.  Open your **Power Apps Solution** (make.powerapps.com).
2.  Click **New** > **More** > **Web Resource**.
3.  Upload your edited `PhoneFormatter.js` file.
4.  **Name:** `new_PhoneFormatter.js` (or your preferred prefix).
5.  **Type:** JavaScript (JScript).
6.  Click **Save** and **Publish**.

#### Step 2: Attach to the Form
Now we tell the form to use this code.

1.  Open the **Form Editor** for the Entity (e.g., Contact or Account Main Form).
2.  Click **Form Properties** (top ribbon) or switch to Classic View if needed.
3.  **Tab 1: Form Libraries**
    * Click **Add Library**.
    * Search for and select your new `new_PhoneFormatter.js` file.
4.  **Tab 2: Event Handlers**
    * **Control:** Select the field you want to format (e.g., `Main Phone`).
    * **Event:** Select `OnChange`.
    * Click **Add**.
        * **Library:** `new_PhoneFormatter.js`
        * **Function:** `MyPortfolio.PhoneScripts.formatPhoneNumber`
        * **Enabled:** Checked.
        * **Pass execution context as first parameter:** **✅ CHECK THIS (Crucial!)**
5.  Click **OK**, then **Save** and **Publish** the form.

✅ **Done!** Open a record, type `1234567890` into the phone field, click away, and watch it transform!

---
*Created by [Bala Gowtham Narisetty]*