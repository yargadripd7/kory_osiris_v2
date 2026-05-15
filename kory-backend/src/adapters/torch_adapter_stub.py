#!/usr/bin/env python3
import sys, json, base64
prompt_b64 = sys.argv[1]
prompt = base64.b64decode(prompt_b64).decode('utf-8')
res = {"request_id": None, "status": "done", "result": f"Torch stub reply: {prompt}"}
print(json.dumps(res))