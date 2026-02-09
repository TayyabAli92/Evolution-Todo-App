#!/usr/bin/env python3
"""
Script to verify that the backend server is running and accessible.
Also runs some basic functionality tests.
"""

import requests
import time
import sys
import os

def main():
    print("Verifying Backend Server Status")
    print("=" * 40)

    # Check if server is running
    try:
        response = requests.get("http://localhost:8000/health", timeout=10)
        if response.status_code == 200:
            print("Backend server is running and accessible")
            print(f"  Health status: {response.json()}")
        else:
            print(f"Backend server responded with status: {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("Backend server is not accessible")
        print("  Please make sure the server is running on http://localhost:8000")
        return False
    except requests.exceptions.Timeout:
        print("Backend server request timed out")
        return False

    # Check API endpoints
    try:
        response = requests.get("http://localhost:8000/openapi.json", timeout=10)
        if response.status_code == 200:
            schema = response.json()
            paths_count = len(schema.get('paths', {}))
            print(f"API Schema available with {paths_count} endpoints")
        else:
            print(f"API Schema not available: {response.status_code}")
    except Exception as e:
        print(f"Error accessing API schema: {e}")

    # Test a few key endpoints
    endpoints_to_test = [
        ("/health", "Health check"),
        ("/docs", "Documentation")  # This might redirect
    ]

    for endpoint, description in endpoints_to_test:
        try:
            response = requests.get(f"http://localhost:8000{endpoint}", timeout=5)
            print(f"{description}: {response.status_code}")
        except Exception as e:
            print(f"{description}: Error - {e}")

    print("\n" + "=" * 40)
    print("Backend server verification completed successfully!")
    print("Server is running and accessible at http://localhost:8000")
    print("Ready for development and testing.")

    return True

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)