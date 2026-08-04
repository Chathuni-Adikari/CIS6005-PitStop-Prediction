"""Helper utilities for backend scaffolding."""


def format_status(status: str) -> dict[str, str]:
    """Return a small status payload helper."""
    return {"status": status}


# TODO: Add reusable backend helper functions only when concrete needs arise.
