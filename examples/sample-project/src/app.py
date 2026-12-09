"""Minimal illustrative inventory behavior; not a production server."""

items = []


def list_items():
    return list(items)


def add_item(name, quantity):
    if not isinstance(name, str) or not name.strip():
        raise ValueError("name must be a non-empty string")
    if isinstance(quantity, bool) or not isinstance(quantity, int) or quantity <= 0:
        raise ValueError("quantity must be a positive integer")
    item = {"name": name.strip(), "quantity": quantity}
    items.append(item)
    return item
