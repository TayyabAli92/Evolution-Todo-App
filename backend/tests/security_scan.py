"""
Security Validation Scanner for Todo Application

This script performs various security checks on the Todo application API.
"""

import requests
import json
import sys
from typing import Dict, List, Any, Tuple
from urllib.parse import urljoin
import re
from datetime import datetime
import argparse


class SecurityScanner:
    def __init__(self, base_url: str):
        self.base_url = base_url.rstrip('/')
        self.session = requests.Session()
        self.results = {
            "vulnerabilities": [],
            "security_headers": {},
            "authentication_tests": {},
            "data_isolation_tests": {},
            "input_validation_tests": {},
            "overall_score": 0
        }

    def check_security_headers(self) -> Dict[str, Any]:
        """Check for security headers."""
        response = self.session.get(self.base_url)
        headers = response.headers

        security_headers_check = {
            "X-Content-Type-Options": headers.get("X-Content-Type-Options") == "nosniff",
            "X-Frame-Options": headers.get("X-Frame-Options") in ["DENY", "SAMEORIGIN"],
            "X-XSS-Protection": headers.get("X-XSS-Protection") == "1; mode=block",
            "Strict-Transport-Security": "max-age" in (headers.get("Strict-Transport-Security") or ""),
            "Content-Security-Policy": headers.get("Content-Security-Policy") is not None
        }

        return security_headers_check

    def test_sql_injection(self, token: str = None) -> List[Dict[str, Any]]:
        """Test for SQL injection vulnerabilities."""
        vulnerabilities = []

        headers = {}
        if token:
            headers["Authorization"] = f"Bearer {token}"

        # Test payloads for SQL injection
        sql_payloads = [
            "' OR '1'='1",
            "' OR '1'='1' --",
            "'; DROP TABLE users; --",
            "' UNION SELECT * FROM users --",
            "admin'--",
            "admin' OR '1'='1'--"
        ]

        # Test on user registration endpoint
        for payload in sql_payloads:
            test_email = f"test{payload}@example.com"
            test_data = {
                "email": test_email,
                "password": "SecurePass123!",
                "first_name": "SQL",
                "last_name": "Test"
            }

            try:
                response = self.session.post(
                    urljoin(self.base_url, "/auth/register"),
                    json=test_data,
                    headers=headers
                )

                # If we get an internal server error or unusual response, it might indicate vulnerability
                if response.status_code in [500, 502, 503, 504]:
                    vulnerabilities.append({
                        "type": "Potential SQL Injection",
                        "endpoint": "/auth/register",
                        "payload": payload,
                        "status_code": response.status_code,
                        "description": "Server returned error status which might indicate SQL injection vulnerability"
                    })
            except Exception:
                pass  # Ignore connection errors

        return vulnerabilities

    def test_cross_site_scripting(self, token: str = None) -> List[Dict[str, Any]]:
        """Test for Cross-Site Scripting (XSS) vulnerabilities."""
        vulnerabilities = []

        headers = {}
        if token:
            headers["Authorization"] = f"Bearer {token}"

        xss_payloads = [
            "<script>alert('XSS')</script>",
            "javascript:alert('XSS')",
            "<img src=x onerror=alert('XSS')>",
            "<svg onload=alert('XSS')>",
            "<iframe src='javascript:alert(\"XSS\")'>",
            "';alert('XSS');//",
            "<h1>Malicious Content</h1>"
        ]

        # Test on todo creation endpoint
        for payload in xss_payloads:
            test_data = {
                "title": f"XSS Test {payload}",
                "description": f"Testing for XSS: {payload}",
                "priority": "medium"
            }

            try:
                response = self.session.post(
                    urljoin(self.base_url, "/todos"),
                    json=test_data,
                    headers=headers
                )

                # Check if the payload is reflected in the response
                if payload in response.text and response.status_code == 200:
                    vulnerabilities.append({
                        "type": "Potential XSS",
                        "endpoint": "/todos",
                        "payload": payload,
                        "status_code": response.status_code,
                        "description": "Input appears to be reflected without proper sanitization"
                    })
            except Exception:
                pass  # Ignore connection errors

        return vulnerabilities

    def test_authentication_bypass(self) -> List[Dict[str, Any]]:
        """Test for authentication bypass vulnerabilities."""
        vulnerabilities = []

        # Try to access protected endpoints without authentication
        protected_endpoints = [
            "/todos",
            "/todos/12345678-1234-5678-9abc-123456789abc",
            "/categories",
            "/users/me"
        ]

        for endpoint in protected_endpoints:
            try:
                response = self.session.get(urljoin(self.base_url, endpoint))
                if response.status_code not in [401, 403, 404, 405]:
                    # If we can access a protected endpoint without auth, that's a vulnerability
                    # Note: 404 and 405 are acceptable responses for non-existent resources or methods
                    if response.status_code == 200:
                        vulnerabilities.append({
                            "type": "Authentication Bypass",
                            "endpoint": endpoint,
                            "status_code": response.status_code,
                            "description": "Able to access protected endpoint without authentication"
                        })
            except Exception:
                pass  # Ignore connection errors

        return vulnerabilities

    def test_horizontal_privilege_escalation(self, token: str = None) -> List[Dict[str, Any]]:
        """Test for horizontal privilege escalation (accessing other users' data)."""
        vulnerabilities = []

        if not token:
            return vulnerabilities

        headers = {"Authorization": f"Bearer {token}"}

        # Try to access a non-existent UUID to see if we get different responses
        # that might indicate the existence of resources
        test_uuids = [
            "11111111-1111-1111-1111-111111111111",
            "22222222-2222-2222-2222-222222222222",
            "33333333-3333-3333-3333-333333333333"
        ]

        for uuid in test_uuids:
            try:
                # Try to access a non-existent todo
                response = self.session.get(
                    urljoin(self.base_url, f"/todos/{uuid}"),
                    headers=headers
                )

                # If we get different responses for different UUIDs, it might leak information
                # about the existence of resources
                if response.status_code in [200, 403, 422]:
                    # 200: Resource found (potential data leak)
                    # 403: Resource exists but access denied (potential data leak)
                    # 422: Validation error (acceptable)
                    if response.status_code in [200, 403]:
                        vulnerabilities.append({
                            "type": "Information Disclosure",
                            "endpoint": f"/todos/{uuid}",
                            "status_code": response.status_code,
                            "description": f"Response code {response.status_code} might leak information about resource existence"
                        })
            except Exception:
                pass  # Ignore connection errors

        return vulnerabilities

    def test_rate_limiting(self) -> List[Dict[str, Any]]:
        """Test for rate limiting implementation."""
        vulnerabilities = []

        # Try to make many requests rapidly to see if rate limiting is enforced
        try:
            success_count = 0
            for i in range(10):  # Make 10 requests
                response = self.session.get(urljoin(self.base_url, "/health"))
                if response.status_code == 200:
                    success_count += 1
                elif response.status_code == 429:
                    # Rate limit is working
                    break

            # If all requests succeeded, rate limiting might not be effective
            if success_count == 10:
                vulnerabilities.append({
                    "type": "Missing Rate Limiting",
                    "endpoint": "/health",
                    "description": "No rate limiting detected - able to make 10 requests rapidly"
                })
        except Exception:
            pass  # Ignore connection errors

        return vulnerabilities

    def test_weak_password_policy(self) -> List[Dict[str, Any]]:
        """Test password policy enforcement."""
        vulnerabilities = []

        # Test with weak passwords
        weak_passwords = [
            "123456",
            "password",
            "admin",
            "qwerty",
            "a",
            "123"
        ]

        for weak_password in weak_passwords:
            test_data = {
                "email": f"weakpass{weak_password}@test.com",
                "password": weak_password,
                "first_name": "Weak",
                "last_name": "Password"
            }

            try:
                response = self.session.post(
                    urljoin(self.base_url, "/auth/register"),
                    json=test_data
                )

                # If registration succeeds with weak password, that's a vulnerability
                if response.status_code == 200:
                    vulnerabilities.append({
                        "type": "Weak Password Policy",
                        "endpoint": "/auth/register",
                        "password": weak_password,
                        "description": "System accepted a weak password"
                    })
                    break  # Just report the first weak password that was accepted
            except Exception:
                pass  # Ignore connection errors

        return vulnerabilities

    def test_excessive_data_exposure(self, token: str = None) -> List[Dict[str, Any]]:
        """Test for excessive data exposure."""
        vulnerabilities = []

        if not token:
            return vulnerabilities

        headers = {"Authorization": f"Bearer {token}"}

        # Check user endpoint for sensitive information exposure
        try:
            response = self.session.get(
                urljoin(self.base_url, "/users/me"),
                headers=headers
            )

            if response.status_code == 200:
                user_data = response.json()

                # Check if sensitive fields are exposed
                sensitive_fields = ["password", "password_hash", "salt", "secret"]
                for field in sensitive_fields:
                    if field in user_data:
                        vulnerabilities.append({
                            "type": "Sensitive Data Exposure",
                            "field": field,
                            "description": f"Sensitive field '{field}' exposed in user data"
                        })
        except Exception:
            pass  # Ignore connection errors

        return vulnerabilities

    def run_security_scan(self) -> Dict[str, Any]:
        """Run the complete security scan."""
        print(f"[+] Starting security scan for {self.base_url}")

        # First, register a test user to get a valid token
        registration_data = {
            "email": f"securityscan+{int(datetime.now().timestamp())}@example.com",
            "password": "SecurePass123!",
            "first_name": "Security",
            "last_name": "Scan"
        }

        register_response = self.session.post(
            urljoin(self.base_url, "/auth/register"),
            json=registration_data
        )

        auth_token = None
        if register_response.status_code == 200:
            auth_data = register_response.json()
            auth_token = auth_data.get("access_token")

        # Run all security tests
        print("[.] Checking security headers...")
        self.results["security_headers"] = self.check_security_headers()

        print("[.] Testing SQL injection...")
        self.results["vulnerabilities"].extend(self.test_sql_injection(auth_token))

        print("[.] Testing XSS...")
        self.results["vulnerabilities"].extend(self.test_cross_site_scripting(auth_token))

        print("[.] Testing authentication bypass...")
        self.results["vulnerabilities"].extend(self.test_authentication_bypass())

        print("[.] Testing horizontal privilege escalation...")
        self.results["vulnerabilities"].extend(self.test_horizontal_privilege_escalation(auth_token))

        print("[.] Testing rate limiting...")
        self.results["vulnerabilities"].extend(self.test_rate_limiting())

        print("[.] Testing weak password policy...")
        self.results["vulnerabilities"].extend(self.test_weak_password_policy())

        print("[.] Testing excessive data exposure...")
        self.results["vulnerabilities"].extend(self.test_excessive_data_exposure(auth_token))

        # Calculate overall security score
        total_tests = len(self.results["vulnerabilities"]) + sum(self.results["security_headers"].values())
        vulnerable_tests = len(self.results["vulnerabilities"])
        passed_security_headers = sum(self.results["security_headers"].values())

        # Calculate score (higher is better)
        if total_tests > 0:
            self.results["overall_score"] = int(((total_tests - vulnerable_tests) / total_tests) * 100)
        else:
            self.results["overall_score"] = 100

        return self.results

    def print_scan_report(self):
        """Print a formatted security scan report."""
        print("\n" + "="*70)
        print("SECURITY SCAN REPORT")
        print("="*70)
        print(f"Target: {self.base_url}")
        print(f"Scan Date: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
        print(f"Overall Security Score: {self.results['overall_score']}/100")
        print()

        print("SECURITY HEADERS:")
        for header, present in self.results["security_headers"].items():
            status = "✓" if present else "✗"
            print(f"  {status} {header}: {'Present' if present else 'Missing'}")
        print()

        print(f"VULNERABILITIES FOUND: {len(self.results['vulnerabilities'])}")
        if self.results["vulnerabilities"]:
            for i, vuln in enumerate(self.results["vulnerabilities"], 1):
                print(f"  {i}. {vuln['type']}")
                print(f"     Endpoint: {vuln.get('endpoint', 'N/A')}")
                print(f"     Description: {vuln['description']}")
                if 'payload' in vuln:
                    print(f"     Payload: {vuln['payload']}")
                print()
        else:
            print("  No vulnerabilities detected!")
        print()

        # Security recommendations based on findings
        print("RECOMMENDATIONS:")
        if not self.results["security_headers"]["X-Content-Type-Options"]:
            print("  • Implement X-Content-Type-Options header")
        if not self.results["security_headers"]["X-Frame-Options"]:
            print("  • Implement X-Frame-Options header")
        if not self.results["security_headers"]["X-XSS-Protection"]:
            print("  • Implement X-XSS-Protection header")
        if not self.results["security_headers"]["Strict-Transport-Security"]:
            print("  • Implement Strict-Transport-Security header")
        if not self.results["security_headers"]["Content-Security-Policy"]:
            print("  • Implement Content-Security-Policy header")

        if not self.results["vulnerabilities"]:
            print("  • No additional recommendations - security posture looks good!")

        print("="*70)


def main():
    parser = argparse.ArgumentParser(description="Todo Application Security Scanner")
    parser.add_argument("--url", default="http://localhost:8000", help="Base URL of the API (default: http://localhost:8000)")
    args = parser.parse_args()

    scanner = SecurityScanner(args.url)
    results = scanner.run_security_scan()
    scanner.print_scan_report()

    # Exit with error if vulnerabilities found
    if results["vulnerabilities"]:
        print(f"\n[!] Security scan detected {len(results['vulnerabilities'])} vulnerabilities")
        sys.exit(1)
    else:
        print(f"\n[+] Security scan completed with no vulnerabilities detected")
        sys.exit(0)


if __name__ == "__main__":
    main()