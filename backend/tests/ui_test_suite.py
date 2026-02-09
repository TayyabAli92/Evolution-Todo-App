"""
UI Test Suite for Todo Application Frontend

This module demonstrates how UI tests would be structured for the frontend components.
In a real implementation, this would use Playwright, Selenium, or similar tools to test
the actual frontend application.
"""

import pytest
import requests
import time
from typing import Dict, List, Any
from dataclasses import dataclass
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.chrome.options import Options


@dataclass
class TestUser:
    """Data class for test user information."""
    email: str
    password: str
    first_name: str
    last_name: str
    access_token: str = ""


class UITestSuite:
    """UI Test Suite for Todo Application Frontend Components."""

    def __init__(self, backend_url: str = "http://localhost:8000", frontend_url: str = "http://localhost:3000"):
        self.backend_url = backend_url
        self.frontend_url = frontend_url
        self.driver = None
        self.test_users = []

    def setup_driver(self):
        """Setup the web driver for UI testing."""
        options = Options()
        options.add_argument("--headless")  # Run in headless mode for CI
        options.add_argument("--no-sandbox")
        options.add_argument("--disable-dev-shm-usage")
        self.driver = webdriver.Chrome(options=options)
        self.driver.implicitly_wait(10)

    def teardown_driver(self):
        """Teardown the web driver."""
        if self.driver:
            self.driver.quit()

    def create_test_user(self, user_id: int) -> TestUser:
        """Create a test user via the API."""
        email = f"uitest{user_id}@example.com"
        user_data = {
            "email": email,
            "password": "SecurePass123!",
            "first_name": f"UI",
            "last_name": f"Test{user_id}"
        }

        response = requests.post(f"{self.backend_url}/auth/register", json=user_data)
        if response.status_code == 200:
            data = response.json()
            user = TestUser(
                email=email,
                password="SecurePass123!",
                first_name=f"UI",
                last_name=f"Test{user_id}",
                access_token=data["access_token"]
            )
            self.test_users.append(user)
            return user
        else:
            raise Exception(f"Failed to create test user: {response.status_code}")

    def test_user_registration_flow(self):
        """Test the user registration flow."""
        if not self.driver:
            self.setup_driver()

        # Navigate to registration page
        self.driver.get(f"{self.frontend_url}/auth/register")

        # Wait for the page to load
        wait = WebDriverWait(self.driver, 10)
        email_field = wait.until(EC.presence_of_element_located((By.NAME, "email")))

        # Fill in registration form
        email_field.send_keys("test@example.com")
        self.driver.find_element(By.NAME, "password").send_keys("SecurePass123!")
        self.driver.find_element(By.NAME, "first_name").send_keys("Test")
        self.driver.find_element(By.NAME, "last_name").send_keys("User")

        # Submit the form
        submit_button = self.driver.find_element(By.XPATH, "//button[@type='submit']")
        submit_button.click()

        # Wait for redirect to dashboard or success message
        success_message = wait.until(
            EC.presence_of_element_located((By.XPATH, "//*[contains(text(), 'Registration successful')]"))
        )

        assert success_message.is_displayed()

    def test_user_login_flow(self):
        """Test the user login flow."""
        if not self.driver:
            self.setup_driver()

        # Create a test user first
        test_user = self.create_test_user(1)

        # Navigate to login page
        self.driver.get(f"{self.frontend_url}/auth/login")

        # Wait for the page to load
        wait = WebDriverWait(self.driver, 10)
        email_field = wait.until(EC.presence_of_element_located((By.NAME, "email")))

        # Fill in login form
        email_field.send_keys(test_user.email)
        self.driver.find_element(By.NAME, "password").send_keys(test_user.password)

        # Submit the form
        submit_button = self.driver.find_element(By.XPATH, "//button[@type='submit']")
        submit_button.click()

        # Wait for redirect to dashboard
        dashboard_element = wait.until(
            EC.presence_of_element_located((By.XPATH, "//*[contains(text(), 'Dashboard')]"))
        )

        assert dashboard_element.is_displayed()

    def test_todo_creation_flow(self):
        """Test the todo creation flow."""
        if not self.driver:
            self.setup_driver()

        # Create and login a test user
        test_user = self.create_test_user(2)

        # For this mock test, we'll assume the user is already logged in
        # In a real test, we'd need to set the auth token in local storage or cookies
        self.driver.get(f"{self.frontend_url}/dashboard/todos")

        wait = WebDriverWait(self.driver, 10)

        # Wait for the page to load
        add_todo_button = wait.until(
            EC.element_to_be_clickable((By.XPATH, "//*[contains(text(), 'Add Todo')]"))
        )

        # Click add todo button
        add_todo_button.click()

        # Fill in todo details
        title_field = wait.until(EC.presence_of_element_located((By.NAME, "title")))
        title_field.send_keys("Test Todo from UI")

        description_field = self.driver.find_element(By.NAME, "description")
        description_field.send_keys("This is a test todo created through UI")

        # Submit the form
        submit_button = self.driver.find_element(By.XPATH, "//button[@type='submit']")
        submit_button.click()

        # Wait for the todo to appear in the list
        todo_item = wait.until(
            EC.presence_of_element_located((By.XPATH, "//*[contains(text(), 'Test Todo from UI')]"))
        )

        assert todo_item.is_displayed()

    def test_todo_management_flow(self):
        """Test the todo management flow (update, complete, delete)."""
        if not self.driver:
            self.setup_driver()

        # Navigate to todos page
        self.driver.get(f"{self.frontend_url}/dashboard/todos")

        wait = WebDriverWait(self.driver, 10)

        # Wait for todos to load
        todo_items = wait.until(
            EC.presence_of_all_elements_located((By.CLASS_NAME, "todo-item"))
        )

        assert len(todo_items) > 0, "No todos found to test management"

        # Test marking a todo as complete
        complete_button = self.driver.find_element(By.XPATH, "//button[contains(@aria-label, 'complete')]")
        complete_button.click()

        # Wait for the status to update
        completed_status = wait.until(
            EC.presence_of_element_located((By.XPATH, "//*[contains(@class, 'completed')]"))
        )

        assert completed_status.is_displayed()

        # Test deleting a todo
        delete_button = self.driver.find_element(By.XPATH, "//button[contains(@aria-label, 'delete')]")
        delete_button.click()

        # Confirm deletion if there's a modal
        confirm_button = self.driver.find_element(By.XPATH, "//button[contains(text(), 'Confirm')]")
        confirm_button.click()

        # Verify the todo is gone
        remaining_todos = self.driver.find_elements(By.CLASS_NAME, "todo-item")
        assert len(remaining_todos) == len(todo_items) - 1

    def test_category_management_flow(self):
        """Test the category management flow."""
        if not self.driver:
            self.setup_driver()

        # Navigate to categories page
        self.driver.get(f"{self.frontend_url}/dashboard/categories")

        wait = WebDriverWait(self.driver, 10)

        # Wait for the page to load
        add_category_button = wait.until(
            EC.element_to_be_clickable((By.XPATH, "//*[contains(text(), 'Add Category')]"))
        )

        # Click add category button
        add_category_button.click()

        # Fill in category details
        name_field = wait.until(EC.presence_of_element_located((By.NAME, "name")))
        name_field.send_keys("Test Category")

        color_field = self.driver.find_element(By.NAME, "color")
        color_field.send_keys("#FF5733")

        # Submit the form
        submit_button = self.driver.find_element(By.XPATH, "//button[@type='submit']")
        submit_button.click()

        # Wait for the category to appear in the list
        category_item = wait.until(
            EC.presence_of_element_located((By.XPATH, "//*[contains(text(), 'Test Category')]"))
        )

        assert category_item.is_displayed()

    def test_navigation_and_routing(self):
        """Test navigation between different pages."""
        if not self.driver:
            self.setup_driver()

        # Test navigation from dashboard to todos
        self.driver.get(f"{self.frontend_url}/dashboard")

        wait = WebDriverWait(self.driver, 10)

        # Click on Todos link in navigation
        todos_link = wait.until(
            EC.element_to_be_clickable((By.XPATH, "//a[contains(@href, '/dashboard/todos')]"))
        )
        todos_link.click()

        # Verify we're on the todos page
        todos_page = wait.until(
            EC.presence_of_element_located((By.XPATH, "//*[contains(text(), 'My Todos')]"))
        )
        assert todos_page.is_displayed()

        # Navigate to categories
        categories_link = self.driver.find_element(By.XPATH, "//a[contains(@href, '/dashboard/categories')]")
        categories_link.click()

        # Verify we're on the categories page
        categories_page = wait.until(
            EC.presence_of_element_located((By.XPATH, "//*[contains(text(), 'My Categories')]"))
        )
        assert categories_page.is_displayed()

    def test_responsive_design(self):
        """Test responsive design by changing window size."""
        if not self.driver:
            self.setup_driver()

        self.driver.get(f"{self.frontend_url}/dashboard")

        # Test mobile view
        self.driver.set_window_size(375, 667)  # iPhone size
        time.sleep(1)  # Allow time for UI to adjust

        # Verify mobile menu exists
        mobile_menu = self.driver.find_element(By.XPATH, "//*[contains(@class, 'mobile-menu')]")
        assert mobile_menu.is_displayed()

        # Test desktop view
        self.driver.set_window_size(1920, 1080)  # Desktop size
        time.sleep(1)  # Allow time for UI to adjust

        # Verify desktop navigation exists
        desktop_nav = self.driver.find_element(By.XPATH, "//*[contains(@class, 'desktop-nav')]")
        assert desktop_nav.is_displayed()

    def run_all_tests(self) -> Dict[str, Any]:
        """Run all UI tests and return results."""
        print("="*60)
        print("UI TEST SUITE EXECUTION")
        print("="*60)

        results = {
            "total_tests": 0,
            "passed_tests": 0,
            "failed_tests": 0,
            "test_results": {}
        }

        # Define tests to run
        tests = [
            ("Registration Flow", self.test_user_registration_flow),
            ("Login Flow", self.test_user_login_flow),
            ("Todo Creation", self.test_todo_creation_flow),
            ("Todo Management", self.test_todo_management_flow),
            ("Category Management", self.test_category_management_flow),
            ("Navigation", self.test_navigation_and_routing),
            ("Responsive Design", self.test_responsive_design),
        ]

        for test_name, test_func in tests:
            results["total_tests"] += 1
            try:
                test_func()
                results["passed_tests"] += 1
                results["test_results"][test_name] = {"status": "PASS", "error": None}
                print(f"[PASS] {test_name}")
            except Exception as e:
                results["failed_tests"] += 1
                results["test_results"][test_name] = {"status": "FAIL", "error": str(e)}
                print(f"[FAIL] {test_name}: {str(e)}")

        self.teardown_driver()

        print("\n" + "="*60)
        print("UI TEST SUITE RESULTS")
        print("="*60)
        print(f"Total Tests: {results['total_tests']}")
        print(f"Passed: {results['passed_tests']}")
        print(f"Failed: {results['failed_tests']}")
        print(f"Success Rate: {results['passed_tests']/results['total_tests']*100:.2f}%")
        print("="*60)

        return results


def main():
    """Main function to run UI tests."""
    import sys

    suite = UITestSuite()
    results = suite.run_all_tests()

    # Exit with error code if tests failed
    if results["failed_tests"] > 0:
        sys.exit(1)
    else:
        sys.exit(0)


if __name__ == "__main__":
    main()