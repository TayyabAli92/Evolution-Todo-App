"""
OpenAPI Specification Validator for Todo Application

This script validates that the API endpoints conform to the OpenAPI specification.
"""

import requests
import json
import yaml
from typing import Dict, List, Any, Optional
from urllib.parse import urljoin
import sys


class OpenAPIValidator:
    def __init__(self, base_url: str):
        self.base_url = base_url.rstrip('/')
        self.openapi_spec = self._fetch_openapi_spec()

    def _fetch_openapi_spec(self) -> Dict[str, Any]:
        """Fetch the OpenAPI specification from the server."""
        try:
            response = requests.get(f"{self.base_url}/openapi.json")
            if response.status_code == 200:
                return response.json()
            else:
                print(f"[-] Failed to fetch OpenAPI spec: {response.status_code}")
                return {}
        except Exception as e:
            print(f"[-] Error fetching OpenAPI spec: {str(e)}")
            return {}

    def validate_spec_loaded(self) -> bool:
        """Check if the OpenAPI spec was loaded successfully."""
        return bool(self.openapi_spec)

    def get_defined_paths(self) -> List[str]:
        """Get all paths defined in the OpenAPI spec."""
        if not self.openapi_spec:
            return []
        return list(self.openapi_spec.get("paths", {}).keys())

    def get_defined_operations(self) -> List[tuple]:
        """Get all operations defined in the OpenAPI spec as (path, method) tuples."""
        operations = []
        if not self.openapi_spec:
            return operations

        paths = self.openapi_spec.get("paths", {})
        for path, methods in paths.items():
            for method in methods.keys():
                if method.upper() in ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD"]:
                    operations.append((path, method.upper()))

        return operations

    def validate_endpoint_exists(self, path: str, method: str) -> bool:
        """Check if an endpoint is defined in the OpenAPI spec."""
        if not self.openapi_spec:
            return False

        paths = self.openapi_spec.get("paths", {})
        if path in paths:
            return method.lower() in paths[path]

        return False

    def validate_path_parameters(self, path: str, method: str) -> Dict[str, Any]:
        """Validate path parameters for an endpoint."""
        if not self.openapi_spec:
            return {"valid": False, "errors": ["OpenAPI spec not loaded"]}

        paths = self.openapi_spec.get("paths", {})
        if path not in paths or method.lower() not in paths[path]:
            return {"valid": False, "errors": [f"Endpoint {method.upper()} {path} not found in spec"]}

        endpoint_spec = paths[path][method.lower()]
        parameters = endpoint_spec.get("parameters", [])

        path_params = [param for param in parameters if param.get("in") == "path"]

        # Extract parameter names from the path template
        path_param_names = []
        import re
        matches = re.findall(r'\{([^}]+)\}', path)
        path_param_names = matches

        spec_param_names = [param["name"] for param in path_params]

        missing_in_spec = set(path_param_names) - set(spec_param_names)
        missing_in_path = set(spec_param_names) - set(path_param_names)

        errors = []
        if missing_in_spec:
            errors.append(f"Path parameters in URL but not in spec: {missing_in_spec}")
        if missing_in_path:
            errors.append(f"Path parameters in spec but not in URL: {missing_in_path}")

        return {
            "valid": len(errors) == 0,
            "errors": errors,
            "path_params_found": path_param_names,
            "spec_params_expected": spec_param_names
        }

    def validate_request_body(self, path: str, method: str) -> Dict[str, Any]:
        """Validate request body schema for an endpoint."""
        if method.upper() not in ["POST", "PUT", "PATCH"]:
            return {"valid": True, "message": "No request body for this method"}

        if not self.openapi_spec:
            return {"valid": False, "errors": ["OpenAPI spec not loaded"]}

        paths = self.openapi_spec.get("paths", {})
        if path not in paths or method.lower() not in paths[path]:
            return {"valid": False, "errors": [f"Endpoint {method.upper()} {path} not found in spec"]}

        endpoint_spec = paths[path][method.lower()]
        request_body = endpoint_spec.get("requestBody", {})

        if not request_body:
            return {"valid": False, "errors": ["No requestBody defined in spec"]}

        content = request_body.get("content", {})
        if not content:
            return {"valid": False, "errors": ["No content defined in requestBody"]}

        # Check for JSON content type
        if "application/json" not in content:
            return {"valid": False, "errors": ["application/json content type not defined"]}

        schema = content["application/json"].get("schema", {})
        if not schema:
            return {"valid": False, "errors": ["No schema defined for application/json content"]}

        return {
            "valid": True,
            "schema": schema,
            "content_types": list(content.keys())
        }

    def validate_response_schema(self, path: str, method: str) -> Dict[str, Any]:
        """Validate response schema for an endpoint."""
        if not self.openapi_spec:
            return {"valid": False, "errors": ["OpenAPI spec not loaded"]}

        paths = self.openapi_spec.get("paths", {})
        if path not in paths or method.lower() not in paths[path]:
            return {"valid": False, "errors": [f"Endpoint {method.upper()} {path} not found in spec"]}

        endpoint_spec = paths[path][method.lower()]
        responses = endpoint_spec.get("responses", {})

        if not responses:
            return {"valid": False, "errors": ["No responses defined in spec"]}

        # Check for at least 200 response
        if "200" not in responses and "201" not in responses:
            return {"valid": False, "warnings": ["No success response (200/201) defined"]}

        success_response = responses.get("200") or responses.get("201")
        if not success_response:
            # Look for any success response (2xx)
            for code, resp in responses.items():
                if code.startswith("2"):
                    success_response = resp
                    break

        if not success_response:
            return {"valid": False, "errors": ["No success response defined"]}

        content = success_response.get("content", {})
        if not content:
            return {"valid": False, "errors": ["No content defined in success response"]}

        # Check for JSON content type
        if "application/json" not in content:
            return {"valid": False, "errors": ["application/json content type not defined for response"]}

        schema = content["application/json"].get("schema", {})
        if not schema:
            return {"valid": False, "errors": ["No schema defined for application/json response"]}

        return {
            "valid": True,
            "schema": schema,
            "content_types": list(content.keys()),
            "defined_responses": list(responses.keys())
        }

    def test_endpoint_accessibility(self, path: str, method: str) -> Dict[str, Any]:
        """Test if an endpoint is accessible."""
        full_url = urljoin(self.base_url, path)

        # Replace path parameters with dummy values
        import re
        path_with_dummy = re.sub(r'\{([^}]+)\}', '123', full_url)

        try:
            if method.upper() == "GET":
                response = requests.get(path_with_dummy)
            elif method.upper() == "POST":
                response = requests.post(path_with_dummy, json={})
            elif method.upper() == "PUT":
                response = requests.put(path_with_dummy, json={})
            elif method.upper() == "DELETE":
                response = requests.delete(path_with_dummy)
            elif method.upper() == "PATCH":
                response = requests.patch(path_with_dummy, json={})
            else:
                # For other methods, try GET as a basic accessibility test
                response = requests.get(path_with_dummy)

            return {
                "accessible": True,
                "status_code": response.status_code,
                "headers": dict(response.headers),
                "method": method
            }
        except Exception as e:
            return {
                "accessible": False,
                "error": str(e),
                "method": method
            }

    def validate_all_endpoints(self) -> Dict[str, Any]:
        """Validate all endpoints defined in the OpenAPI spec."""
        if not self.openapi_spec:
            return {"valid": False, "errors": ["Could not load OpenAPI specification"]}

        results = {
            "total_endpoints": 0,
            "valid_endpoints": 0,
            "invalid_endpoints": [],
            "endpoint_details": {}
        }

        operations = self.get_defined_operations()
        results["total_endpoints"] = len(operations)

        for path, method in operations:
            print(f"[.] Validating {method} {path}")

            endpoint_result = {
                "path": path,
                "method": method,
                "valid": True,
                "checks": {}
            }

            # Validate path parameters
            path_validation = self.validate_path_parameters(path, method)
            endpoint_result["checks"]["path_params"] = path_validation
            if not path_validation["valid"]:
                endpoint_result["valid"] = False

            # Validate request body (for methods that have bodies)
            if method in ["POST", "PUT", "PATCH"]:
                body_validation = self.validate_request_body(path, method)
                endpoint_result["checks"]["request_body"] = body_validation
                if not body_validation["valid"]:
                    endpoint_result["valid"] = False

            # Validate response schema
            response_validation = self.validate_response_schema(path, method)
            endpoint_result["checks"]["response_schema"] = response_validation
            if not response_validation["valid"]:
                endpoint_result["valid"] = False

            # Test accessibility
            accessibility = self.test_endpoint_accessibility(path, method)
            endpoint_result["checks"]["accessibility"] = accessibility

            results["endpoint_details"][f"{method}_{path}"] = endpoint_result

            if endpoint_result["valid"]:
                results["valid_endpoints"] += 1
            else:
                results["invalid_endpoints"].append({
                    "path": path,
                    "method": method,
                    "checks": endpoint_result["checks"]
                })

        return results

    def print_validation_report(self, results: Dict[str, Any]):
        """Print a formatted validation report."""
        print("\n" + "="*70)
        print("OPENAPI SPECIFICATION VALIDATION REPORT")
        print("="*70)

        if not results.get("total_endpoints"):
            print("No endpoints found in OpenAPI specification.")
            return

        print(f"Total Endpoints Defined: {results['total_endpoints']}")
        print(f"Valid Endpoints: {results['valid_endpoints']}")
        print(f"Invalid Endpoints: {len(results['invalid_endpoints'])}")
        print(f"Success Rate: {results['valid_endpoints']/results['total_endpoints']*100:.2f}%")

        if results['invalid_endpoints']:
            print("\nINVALID ENDPOINTS:")
            for invalid in results['invalid_endpoints']:
                print(f"  {invalid['method']} {invalid['path']}")
                for check_name, check_result in invalid['checks'].items():
                    if isinstance(check_result, dict) and not check_result.get('valid', True):
                        errors = check_result.get('errors', [])
                        if errors:
                            print(f"    - {check_name}: {', '.join(errors)}")

        print("\nVALID ENDPOINTS:")
        valid_count = 0
        for key, details in results['endpoint_details'].items():
            if details['valid']:
                method, path = details['method'], details['path']
                print(f"  {method} {path}")
                valid_count += 1

        print("\nACCESSIBILITY STATUS:")
        for key, details in results['endpoint_details'].items():
            accessibility = details['checks'].get('accessibility', {})
            status = accessibility.get('status_code', 'N/A')
            accessible = accessibility.get('accessible', False)
            method = details['method']
            path = details['path']

            status_icon = "✓" if accessible and str(status).startswith('2') else "✗"
            print(f"  {status_icon} {method} {path} -> {status}")

        print("="*70)


def main():
    import sys
    import argparse

    parser = argparse.ArgumentParser(description="OpenAPI Specification Validator")
    parser.add_argument("--url", default="http://localhost:8000", help="Base URL of the API (default: http://localhost:8000)")
    args = parser.parse_args()

    print(f"[+] Initializing OpenAPI validator for {args.url}")

    validator = OpenAPIValidator(args.url)

    if not validator.validate_spec_loaded():
        print("[-] Could not load OpenAPI specification. Is the server running?")
        sys.exit(1)

    print(f"[+] Loaded OpenAPI spec with {len(validator.get_defined_paths())} paths")

    results = validator.validate_all_endpoints()
    validator.print_validation_report(results)

    # Exit with error if validation failed
    if results['valid_endpoints'] < results['total_endpoints']:
        print(f"\n[!] Validation incomplete: {results['total_endpoints'] - results['valid_endpoints']} endpoints have issues")
        sys.exit(1)
    else:
        print(f"\n[+] All {results['valid_endpoints']} endpoints validated successfully")
        sys.exit(0)


if __name__ == "__main__":
    main()