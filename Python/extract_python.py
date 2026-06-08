import requests
import json
import time

# 1. AUTHENTICATION & HEADERS
headers = {
    "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7IklEIjoiNjFlYjVjNDYtYjE5OC00NzM2LWE0OGItY2U4OTY3ZjM4ODZhIiwiQ3JlYXRlZEF0IjoiMjAyNS0xMi0zMVQwNjo0MjozOS43MzQ4MVoiLCJVcGRhdGVkQXQiOiIyMDI2LTAyLTA1VDA4OjA4OjA5LjAxNzIwNFoiLCJEZWxldGVkQXQiOm51bGwsIkVtYWlsIjoic2Fpa3Jpc2huYS5rQHN1aC5lZHUuaW4iLCJGaXJzdE5hbWUiOiJTYWkgS3Jpc2huYSIsIk1pZGRsZU5hbWUiOiIiLCJMYXN0TmFtZSI6IksiLCJQaG9uZU51bWJlciI6IiIsIlRoaXJkUGFydHlVc2VySUQiOiJRUjNpR3NDIiwiVGhpcmRQYXJ0eVByb3ZpZGVyVHlwZSI6MSwiUHJvZmlsZVBpY3R1cmUiOiIifSwic3NvVHlwZSI6IkNhbHl4UG9kIiwiZXhwIjoxNzgwNzM5OTIyfQ.M5ZgbV1sWYWMimqb6H5vvkoZ7-QdS4eRrT7I-JS7cMk",
    "Content-Type": "application/json",
    "Accept": "application/json, text/plain, */*",
    "organisation-id": "a7162683-8a03-4d93-8ce0-15232ddf744f",
    "Origin": "https://test.pod.ai"
}

# 2. THE API ENDPOINT
base_url = "https://test-api.pod.ai/api/question-list/shared-question-bank/c0ff1cc8-0b7d-4c0a-be35-f5a72b452a99/"

all_questions = []
page = 1
per_page = 100 

print("Starting extraction of 6,100 questions...")

while True:
    # Constructing the URL for the current page
    url = f"{base_url}?page={page}&perPage={per_page}"
    
    try:
        response = requests.get(url, headers=headers)
        
        if response.status_code != 200:
            print(f"Error on page {page}. Status Code: {response.status_code}")
            print(f"Server message: {response.text}")
            break
            
        data = response.json()
        
        # 3. EXTRACTION
        questions_on_page = data.get("results", [])
        
        # If the array is empty, we've reached the end of the pages
        if not questions_on_page:
            print("No more questions found. Finished fetching!")
            break
            
        all_questions.extend(questions_on_page)
        print(f"Fetched page {page} ({len(questions_on_page)} questions). Total saved: {len(all_questions)}")
        
        page += 1
        
        # Throttle the requests so the server doesn't block you
        time.sleep(1.5) 
        
    except Exception as e:
        print(f"A connection error occurred: {e}")
        break

# 4. SAVE TO FILE
output_filename = "all_6100_questions.json"
with open(output_filename, 'w', encoding='utf-8') as f:
    json.dump(all_questions, f, indent=4, ensure_ascii=False)

print(f"\nDone! Successfully extracted {len(all_questions)} questions and saved to '{output_filename}'.")