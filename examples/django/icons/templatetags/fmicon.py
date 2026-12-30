"""Template tag that inlines an fmicon SVG from static/icons/."""

import re
from pathlib import Path

from django import template
from django.utils.html import escape
from django.utils.safestring import mark_safe

register = template.Library()

ICON_ROOT = Path(__file__).resolve().parent.parent / "static" / "icons"
ICON_NAME = re.compile(r"^[a-z0-9-]+/[a-z0-9-]+$")
SVG_TAG = re.compile(r"<svg\b[^>]*>")
SIZE_ATTR = re.compile(r'\s(?:width|height)="[^"]*"')


@register.simple_tag
def icon(name, size=24, label=""):
    """Return an inline <svg> for ``style/icon-name``, e.g. "linear/home".

    The SVG takes the page's text colour (``currentColor``). With a label the
    icon gets ``role="img"`` and ``aria-label``; without one it stays hidden
    from screen readers.
    """
    if not ICON_NAME.fullmatch(name):
        raise ValueError(f"Invalid icon name: {name!r}")

    svg = (ICON_ROOT / f"{name}.svg").read_text(encoding="utf-8")
    attrs = f'role="img" aria-label="{escape(label)}"' if label else 'aria-hidden="true"'

    def set_attrs(match):
        tag = SIZE_ATTR.sub("", match.group(0))
        return tag.replace("<svg", f'<svg width="{int(size)}" height="{int(size)}" {attrs}', 1)

    return mark_safe(SVG_TAG.sub(set_attrs, svg, count=1))
