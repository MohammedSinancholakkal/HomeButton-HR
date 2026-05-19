import "./templates/employees_with_unmarked_attendance.html";
import "./templates/feedback_summary.html";
import "./templates/feedback_history.html";
import "./templates/rating.html";
import "./utils";
import "./utils/payroll_utils";
import "./utils/leave_utils";
import "./salary_slip_deductions_report_filters.js";

// Instant Client-Side URL & Route Interceptor
function instantRedirectGuard() {
	if (typeof window === "undefined") return;

	const currentPath = window.location.pathname;
	const currentHash = window.location.hash;

	// 1. Redirect if path is legacy desk, app dashboard, or home
	if (currentPath === "/desk" || currentPath === "/app" || currentPath === "/") {
		if (!currentHash || currentHash === "#desktop" || currentHash === "#" || currentHash === "#Workspace/Desktop") {
			window.location.replace("/app/hr-setup");
			return;
		}
	}

	// 2. Redirect if path is a forbidden/non-HR workspace
	let currentWorkspace = currentPath;
	if (currentWorkspace.endsWith('/')) {
		currentWorkspace = currentWorkspace.slice(0, -1);
	}
	const forbiddenWorkspaces = [
		"/app/accounting",
		"/app/stock",
		"/app/buying",
		"/app/selling",
		"/app/assets",
		"/app/projects",
		"/app/crm",
		"/app/manufacturing",
		"/app/subcontracting",
		"/app/retail",
		"/app/loan",
		"/app/support",
		"/app/build",
		"/app/settings"
	];

	if (forbiddenWorkspaces.some(w => currentWorkspace.startsWith(w))) {
		window.location.replace("/app/hr-setup");
	}
}

// Hook into all browser client-side routing events for instant interception (no delay!)
if (typeof window !== "undefined") {
	window.addEventListener("popstate", instantRedirectGuard);
	window.addEventListener("hashchange", instantRedirectGuard);

	// Overwrite History pushState
	const originalPush = window.history.pushState;
	window.history.pushState = function(...args) {
		originalPush.apply(this, args);
		instantRedirectGuard();
	};

	// Overwrite History replaceState
	const originalReplace = window.history.replaceState;
	window.history.replaceState = function(...args) {
		originalReplace.apply(this, args);
		instantRedirectGuard();
	};

	// Execute immediately
	instantRedirectGuard();
}

// 2. Continuous Sidebar, Navbar, and Desktop Icon Isolation (Hides Non-HR Sections)
function isolateFrappeHRMS() {
	if (typeof window === "undefined") return;

	const allowedHRWorkspaces = [
		"/app/hr-setup",
		"/app/hr",
		"/app/payroll",
		"/app/leaves",
		"/app/expenses",
		"/app/recruitment",
		"/app/performance",
		"/app/shift-attendance",
		"/app/shift-&-attendance",
		"/app/tax-&-benefits",
		"/app/tax-benefits",
		"/app/tenure",
		"/app/frappe-hr"
	];

	// A. Sidebar Workspace Links
	document.querySelectorAll('.sidebar-item-container a, .desk-sidebar a, .sidebar-section a').forEach(el => {
		const href = el.getAttribute('href');
		if (href && href.startsWith('/app/')) {
			const isAllowed = allowedHRWorkspaces.some(allowed => href.startsWith(allowed));
			if (!isAllowed) {
				const sidebarItem = el.closest('.sidebar-item-container') || el.closest('.standard-sidebar-item') || el.closest('.sidebar-link') || el;
				if (sidebarItem) {
					sidebarItem.style.display = 'none';
				}
			}
		}
	});

	// B. Legacy Desktop Module Cards (in case they bypass to /desk)
	document.querySelectorAll('.module-card-link, .desk-card, .shortcut-card-link').forEach(el => {
		const href = el.getAttribute('href');
		if (href) {
			const isAllowed = allowedHRWorkspaces.some(allowed => href.includes(allowed) || allowed.includes(href));
			if (!isAllowed) {
				el.style.display = 'none';
			}
		}
	});

	// C. Navbar App Switcher / App logo navigation overrides
	const brandLogo = document.querySelector('.navbar-brand, .app-logo, .frappe-brand');
	if (brandLogo && brandLogo.getAttribute('href') !== '/app/hr-setup') {
		brandLogo.setAttribute('href', '/app/hr-setup');
		// Also intercept clicks to prevent default navigation to /app
		brandLogo.onclick = function(e) {
			e.preventDefault();
			window.location.href = '/app/hr-setup';
		};
	}

	// D. Hide "Desktop" item in the sidebar header dropdown menu
	document.querySelectorAll('a, li, span, button').forEach(el => {
		const text = el.textContent || el.innerText || "";
		if (text.trim() === "Desktop") {
			const dropdownItem = el.closest('.dropdown-item') || el.closest('li') || (el.tagName === 'A' ? el : null);
			if (dropdownItem) {
				dropdownItem.style.display = 'none';
			}
		}
	});

}

// Run immediately and setup a polling hook to capture lazy-loaded elements
if (typeof window !== "undefined") {
	isolateFrappeHRMS();
	setTimeout(isolateFrappeHRMS, 100);
	setTimeout(isolateFrappeHRMS, 500);
	setInterval(isolateFrappeHRMS, 1500);

	// G. MutationObserver to instantly hide 'Desktop' options as soon as they are added to the DOM (no flicker!)
	if (typeof MutationObserver !== "undefined") {
		const observer = new MutationObserver((mutations) => {
			document.querySelectorAll('a, li, span, button').forEach(el => {
				const text = el.textContent || el.innerText || "";
				if (text.trim() === "Desktop") {
					const dropdownItem = el.closest('.dropdown-item') || el.closest('li') || (el.tagName === 'A' ? el : null);
					if (dropdownItem && dropdownItem.style.display !== 'none') {
						dropdownItem.style.display = 'none';
					}
				}
			});
		});

		observer.observe(document.body, {
			childList: true,
			subtree: true
		});
	}
}



