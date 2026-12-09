# Sample features

| Feature | Verified behavior | Evidence |
|---|---|---|
| List items | `list_items()` returns a shallow copy of the module-level item list. | [`src/app.py`, `list_items`](../src/app.py) |
| Add item | `add_item(name, quantity)` rejects blank/non-string names and non-positive/non-integer quantities, stores a normalized name, and returns the item. | [`src/app.py`, `add_item`](../src/app.py) |
| Persistence | State is held in the process-local `items` list and is not persisted across restarts. | [`src/app.py`, `items`](../src/app.py) |

The README describes HTTP routes as intended sample behavior, but `src/app.py` defines functions only and contains no HTTP router. Do not treat those README paths as implemented routes.
