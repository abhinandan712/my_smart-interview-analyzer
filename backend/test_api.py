import requests
import json

print("Testing Backend API...")
print("-" * 50)

# Test 1: Get Questions
try:
    response = requests.get("http://localhost:5000/api/questions")
    print(f"✓ GET /api/questions - Status: {response.status_code}")
    print(f"  Questions: {len(response.json()['questions'])} found")
except Exception as e:
    print(f"✗ GET /api/questions - Error: {e}")

print()

# Test 2: Analyze Response
try:
    data = {
        "question": "Tell me about yourself",
        "answer": "I am a software developer with 5 years of experience."
    }
    response = requests.post("http://localhost:5000/api/analyze", json=data)
    print(f"✓ POST /api/analyze - Status: {response.status_code}")
    result = response.json()
    if result.get('success'):
        print(f"  Analysis received successfully")
    else:
        print(f"  Error: {result.get('error')}")
except Exception as e:
    print(f"✗ POST /api/analyze - Error: {e}")

print("-" * 50)
print("Backend test complete!")
