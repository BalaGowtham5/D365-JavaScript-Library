# 🚀 Dynamics 365 & Power Apps JavaScript Portfolio

## 📄 Project Overview
This repository contains a curated collection of **Client API (JavaScript)** solutions designed for **Microsoft Dynamics 365** and **Model-Driven Apps**.

While the Power Platform offers "Low-Code" tools like Business Rules, real-world enterprise requirements often demand complex logic that can only be achieved via code. This portfolio demonstrates my ability to bridge that gap using the `Xrm` object model, Web API, and modern UI controls.

## 🛠️ Tech Stack
* **Language:** JavaScript (ECMAScript 6+)
* **Platform:** Microsoft Power Platform / Dynamics 365 Sales & Customer Service
* **APIs Used:**
    * `Xrm.Page` / `formContext` (Form Logic)
    * `Xrm.WebApi` (CRUD Operations)
    * `Xrm.Navigation` (Dialogs & Side Panes)
    * `Xrm.Utility` (Global Context & User Settings)

---

## 📂 Script Catalog

Below is a list of the scripts included in this repository. Click the **Script Name** to view the code and documentation.

| # | Script Name | Key Concept / API | Scenario |
| :--- | :--- | :--- | :--- |
| **01** | [**Phone Number Formatter**](./Script1_PhoneFormatter) | **Regex** / String Manipulation | Auto-formats inputs like `1234567890` into `(123) 456-7890` on the fly. |
| **02** | [**Auto-Populate City/State**](./Script2_ZipCodeAutoPopulate) | **Web API** (`retrieveMultiple`) | Queries a custom Zip Code table to auto-fill address fields based on user input. |
| **03** | [**Role-Based Field Locking**](./Script3_UserRoleLocking) | **User Settings** / Security | Checks logged-in user's Security Roles to lock sensitive fields (e.g., Credit Limit) for non-managers. |
| **04** | [**Complex Save Validation**](./Script4_PreventSaveValidation) | **Save Event** (`preventDefault`) | Prevents saving a record if specific criteria are missing (e.g., "Must have Email OR Phone"). |
| **05** | [**Confirmation Dialog**](./Script5_ConfirmDialog) | **Navigation** (`openConfirmDialog`) | Interrupts the user with a "Are you sure?" popup if they enter an unusually high discount. |
| **06** | [**Dynamic Tab Visibility**](./Script6_TabVisibility) | **UI Controls** (Tabs/Sections) | Hides or Shows entire form tabs based on dropdown selections to keep the UI clean. |
| **07** | [**Subgrid Validation**](./Script7_SubgridValidation) | **Grid Context** | Prevents closing a record if a related Subgrid (e.g., "Project Tasks") is empty. |
| **08** | [**Business Day Calculator**](./Script8_BusinessDayCalc) | **Date Logic** (Loops) | Calculates a Due Date by adding days to a Start Date while automatically skipping Weekends. |
| **09** | [**Custom Lookup Filter**](./Script9_LookupFilter) | **PreSearch** / **FetchXML** | Forces a Lookup field to filter results by complex criteria (e.g., "Show only Vendors"). |
| **10** | [**BPF Gatekeeper**](./Script10_BPFGatekeeper) | **Process Flow API** | Blocks the user from clicking "Next Stage" on the Business Process Flow ribbon if data is missing. |
| **11** | [**Modern Side Panes**](./Script11_SidePaneHelper) | **Modern App API** (`sidePanes`) | Opens a related record (e.g., Contact) in a split-screen side panel without leaving the main page. |

---

## ❓ Common Interview Question: "Why JavaScript vs. Business Rules?"

Throughout this portfolio, I strictly use JavaScript only when **Standard Business Rules** are insufficient.
* **Regex:** Business Rules cannot validate patterns (Script 1).
* **Cross-Entity Data:** Business Rules cannot fetch data from other tables (Script 2).
* **User Identity:** Business Rules cannot check "Who" the user is (Script 3).
* **UI Dialogs:** Business Rules cannot show pop-ups (Script 5).
* **Complex Logic:** Business Rules struggle with loops and complex "Else/If" structures (Script 8).

## 🚀 How to Deploy

1.  **Download:** Clone this repository or download the specific `.js` file you need.
2.  **Upload:** Go to **make.powerapps.com** -> **Solutions** -> **New Web Resource**.
3.  **Attach:** Open your **Form Editor**, add the library, and bind the function to the specific Event Handler (OnLoad, OnChange, or OnSave).
4.  **Context:** *Always* remember to check **"Pass execution context as first parameter"**.

---
*Created by [Bala Gowtham Narisetty]*