import json
import os
from openai import OpenAI
try:
    client = OpenAI(
      base_url="https://integrate.api.nvidia.com/v1",
      api_key=os.environ["NVIDIA_API_KEY"]
    )
    models = client.models.list()
    for m in models.data:
        if "llama" in m.id:
            print(m.id)
except Exception as e:
    print("ERROR", str(e))
