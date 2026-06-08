# Home Button HRMS: Payroll Module Documentation

Welcome to the official documentation for the **Payroll Module** in Home Button HRMS. This document outlines the system architecture, configuration guides for the core masters, processing workflows, and the database schema blueprint.

---

## 1. Payroll Workflow Architecture

The payroll process moves in a sequence from initial master configurations to employee assignments, dynamic leave/attendance calculations, payslip generation, and finally general ledger posting.

```mermaid
graph TD
    subgraph Masters [1. Master Configurations]
        PP[Payroll Period]
        ITS[Income Tax Slab]
        SC[Salary Component]
        SS[Salary Structure]
    end

    subgraph Assignment [2. Employee Assignment]
        SSA[Salary Structure Assignment]
    end

    subgraph Execution [3. Processing Cycle]
        PE[Payroll Entry]
        ATT[Attendance / LWP Calculation]
        SSlip[Salary Slip]
    end

    subgraph Finance [4. Accounting Bookkeeping]
        GL[General Ledger Entries]
    end

    %% Flow relationships
    PP --> ITS
    ITS --> SS
    SC --> SS
    SS --> SSA
    SSA --> PE
    PE --> ATT
    ATT --> SSlip
    SSlip --> GL
```

---

## 2. Setting Up Core Payroll Masters

Below is the step-by-step procedure to set up the four foundational masters of the Payroll Module.

### 2.1. Payroll Period
The **Payroll Period** defines your company's fiscal or tax year. It is used to project annual earnings for tax slabs.

* **Navigation**: `Payroll > Setup > Payroll Period`
* **Core Fields to Configure**:
  * **Company**: The organization this period applies to (e.g., `home button (Demo)`).
  * **Start Date**: The beginning of the fiscal cycle (e.g., `2026-04-01`).
  * **End Date**: The end of the fiscal cycle (e.g., `2027-03-31`).
  * **Periods (Child Table)**: Define the monthly sub-periods. Add 12 rows representing each calendar month of the fiscal year.

---

### 2.2. Income Tax Slab
The **Income Tax Slab** defines the tax brackets and rates applied to the projected annual taxable income of employees.

* **Navigation**: `Payroll > Setup > Income Tax Slab`
* **Core Fields to Configure**:
  * **Name**: Descriptive identifier (e.g., `India New Tax Regime FY 26-27`).
  * **Effective From**: Date the tax rates take effect (usually the start of the Payroll Period, e.g., `2026-04-01`).
  * **Standard Exemption**: Flat tax-free allowance deducted from annual income (e.g., `75,000.00`).
  * **Allow Tax Exemption**: Check this if declarations/proof submissions (e.g. investments, insurance) are allowed.
  * **Taxable Salary Slabs (Table)**: Enter annual income tax brackets:
    * From `0.00` to `300,000.00` at `0%`
    * From `300,000.00` to `700,000.00` at `5%`
    * From `700,000.00` to `1,000,000.00` at `10%` (and so on...)
  * **Taxable Income Relief Threshold Limit**: The net taxable income limit under which tax is fully rebated (e.g., `700,000.00`).

---

### 2.3. Salary Component
A **Salary Component** defines a single line item of earnings (e.g., Basic, HRA) or deductions (e.g., Tax, PF).

* **Navigation**: `Payroll > Masters > Salary Component`
* **Core Fields to Configure**:
  * **Name & Abbreviation**: Choose an abbreviation for formula referencing (e.g., Name: `Basic Salary`, Abbreviation: `B`).
  * **Type**: Select either `Earning` or `Deduction`.
  * **Depends on Payment Days**: Check if the amount should be prorated based on attendance/absents.
  * **Is Tax Applicable**: Check if the earning component is subject to income tax.
  * **Variable Tax Component**: For the `Income Tax` deduction, check this field to link it to the tax slab calculations.

---

### 2.4. Salary Structure
The **Salary Structure** acts as the template combining earnings, deductions, and calculation rules for a specific group of employees.

* **Navigation**: `Payroll > Masters > Salary Structure`
* **Core Fields to Configure**:
  * **Name**: Template name (e.g., `Developer Salary Structure`).
  * **Payroll Frequency**: Frequency of payouts (e.g., `Monthly`, `Weekly`).
  * **Earnings & Deductions Tables**: Add components and specify their formula:
    * E.g., `Basic Salary` $\rightarrow$ `base * 0.50` (50% of assigned base salary).
    * E.g., `HRA` $\rightarrow$ `B * 0.40` (40% of Basic Salary abbreviation).
    * E.g., `Provident Fund` $\rightarrow$ `B * 0.12` (12% of Basic Salary).

---

## 3. The Processing Workflow (How to Run Payroll)

Once the masters are ready, follow this operational workflow to run payroll monthly:

### Step 1: Salary Structure Assignment
You must assign a structure to every active employee.
* Go to **Salary Structure Assignment**.
* Select the **Employee** and **Salary Structure**.
* Enter their unique **Base Salary** (e.g., `60,000.00`) and the **From Date**.

### Step 2: Payroll Entry
To process salaries in bulk:
* Navigate to **Payroll Entry** and create a new record.
* Specify the **Company**, **Payroll Frequency**, and **Date Range** (e.g., `2026-05-01` to `2026-05-31`).
* Click **Get Employees** to fetch eligible staff members.
* Click **Create Salary Slips** to generate draft payslips.

### Step 3: Attendance Verification & LWP
During salary slip calculation, the system checks employee attendance records.
* **Payment Days** are calculated as: 
  $$\text{Payment Days} = \text{Total Period Days} - \text{Holidays} - \text{Leave Without Pay (LWP)} - \text{Absent Days}$$
* Components marked with *Depends on Payment Days* are automatically scaled down:
  $$\text{Actual Component Earning} = \text{Full Component Amount} \times \frac{\text{Payment Days}}{\text{Total Period Days}}$$

### Step 4: Submission & Journal Entries
* Inspect and submit individual **Salary Slips** (or submit the parent **Payroll Entry** to batch-submit all slips).
* Upon submission, the system posts ledger entries:
  * **Debit**: `Salary Expenses` (E.g., Direct Wages/Administrative Salaries)
  * **Credit**: `Salaries Payable` (Liability account)
* Click **Make Bank Entry** to post the bank payment:
  * **Debit**: `Salaries Payable`
  * **Credit**: `Bank Account` (Cash disbursement)

---

## 4. Developer Blueprint & Data Schemas

If modifying or extending this payroll system, understand the following data models:

### 4.1. Relational Entity Schema
```
  [Employee] (date_of_joining, relieving_date, bank_details)
       ▲
       │ (1 to Many)
  [Salary Structure Assignment] (base_salary, from_date, active)
       │
       ▼ (Many to 1)
  [Salary Structure] (frequency, timesheet_based)
       ├── [Earnings Table] ──► [Salary Component] (depends_on_payment_days, taxable)
       └── [Deductions Table] ─► [Salary Component] (variable_tax_component)
```

### 4.2. Salary Slip Calculation Loop (Pseudocode)
When a salary slip is validated, the controller executes the following logic:
```python
def calculate_net_pay(self):
    # 1. Fetch active structure assignment
    self._salary_structure_assignment = get_active_assignment(self.employee, self.start_date)
    
    # 2. Get attendance and LWP days
    self.payment_days = calculate_payment_days(self.employee, self.start_date, self.end_date)
    
    # 3. Calculate Earnings
    for earning in self.earnings:
        amount = eval_formula(earning.formula, data={"base": self.base})
        if earning.depends_on_payment_days:
            amount = amount * (self.payment_days / self.total_working_days)
        earning.amount = amount
    
    # 4. Calculate Taxes based on Slabs
    annual_projected_earnings = project_annual_ctc(self)
    annual_tax = calculate_tax_from_slabs(annual_projected_earnings, self.tax_slab)
    self.income_tax = (annual_tax - self.tax_paid_to_date) / self.remaining_months
    
    # 5. Compute Net Totals
    self.gross_pay = sum(e.amount for e in self.earnings)
    self.total_deductions = sum(d.amount for d in self.deductions) + self.income_tax
    self.net_pay = self.gross_pay - self.total_deductions
```
