import requests

def fetch_data():
    response = requests.get("https://api.github.com")
    return response.json()

print(fetch_data())