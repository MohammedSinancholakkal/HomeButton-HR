
import frappe
from frappe.utils import getdate, add_days, nowdate

def run_checks():
    check_attendance_inconsistencies()
    check_onboarding_inconsistencies()

def check_attendance_inconsistencies():
    print("--- Checking Attendance Inconsistencies ---")
    
    # 1. Approved Leaves without Attendance records
    leaves = frappe.get_all("Leave Application", filters={
        "status": "Approved",
        "docstatus": 1,
        "from_date": [">=", add_days(nowdate(), -30)]
    }, fields=["name", "employee", "from_date", "to_date"])
    
    found_issue = False
    for leave in leaves:
        curr = getdate(leave.from_date)
        end = getdate(leave.to_date)
        while curr <= end:
            if curr <= getdate(nowdate()):
                att = frappe.db.exists("Attendance", {"employee": leave.employee, "attendance_date": curr, "docstatus": 1})
                if not att:
                    print(f"Issue: Approved Leave {leave.name} for {leave.employee} on {curr} has no Attendance record.")
                    found_issue = True
            curr = add_days(curr, 1)
    
    if not found_issue:
        print("No Attendance inconsistencies found.")

def check_onboarding_inconsistencies():
    print("\n--- Checking Onboarding Inconsistencies ---")
    
    # 1. Onboarding stuck in "In Process" for too long
    old_onboarding = frappe.get_all("Employee Onboarding", filters={
        "boarding_status": "In Process",
        "creation": ["<", add_days(nowdate(), -30)],
        "docstatus": 1
    }, fields=["name", "creation", "employee_name"])
    
    found_warning = False
    for onb in old_onboarding:
        print(f"Warning: Onboarding {onb.name} ({onb.employee_name}) has been 'In Process' since {onb.creation}.")
        found_warning = True

    # 2. Completed Onboarding without Employee record
    completed_no_emp = frappe.get_all("Employee Onboarding", filters={
        "boarding_status": "Completed",
        "employee": ["is", "not set"],
        "docstatus": 1
    }, fields=["name", "employee_name"])
    
    for onb in completed_no_emp:
        print(f"Issue: Onboarding {onb.name} is 'Completed' but no Employee record is linked.")
        found_warning = True
        
    if not found_warning:
        print("No Onboarding inconsistencies found.")
