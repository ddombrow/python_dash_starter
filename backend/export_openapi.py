"""Export the FastAPI OpenAPI schema to a JSON file without starting the server."""

import json
from pathlib import Path

from app.main import app

output = Path(__file__).parent.parent / "openapi.json"
output.write_text(json.dumps(app.openapi(), indent=2))
print(f"Wrote {output}")
