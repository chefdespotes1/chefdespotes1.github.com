# Sample Inventory

A fictional in-memory inventory example used to demonstrate evidence-backed project memory.

## Illustrative behavior

- A `GET /items` endpoint could return the current item collection.
- A `POST /items` endpoint could add an item with a non-empty name and a positive integer quantity.
- Item state exists only in process memory and resets when the process restarts.

The first two bullets describe illustrative HTTP behavior only; this sample does not implement HTTP routes. `src/app.py` implements analogous list/add functions and has no database or persistence layer.
