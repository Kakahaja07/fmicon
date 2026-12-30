# Django example

A small Django project that shows fmicon icons in templates, both as inline SVG from a template tag and as static files.

## What it shows

- A template tag `{% icon "style/name" size "label" %}` that inlines `static/icons/<style>/<name>.svg`, sets `width`/`height`, and adds `role="img"` with an `aria-label` when a label is given
- Icons at different sizes and styles (`linear`, `bold`, `glass`), coloured by the page's CSS through `currentColor`
- Static file setup with `{% static %}`, plus `STATICFILES_DIRS` pointing at `icons/static/`

## How to run

From this folder, with Django installed:

```bash
pip install "django>=5.0"
python manage.py runserver
```

Then open http://127.0.0.1:8000. Without a global install you can use [uv](https://docs.astral.sh/uv/):

```bash
uv run --with "django>=5.0" python manage.py runserver
```

To check the project without starting a server:

```bash
uv run --with "django>=5.0" python manage.py check
```

## Files

- `icons/templatetags/fmicon.py` is the `icon` template tag
- `templates/index.html` uses the tag and `{% static %}` to render the page
- `icons/static/icons/<style>/<name>.svg` are copies from `fmicon-svg`; add more styles or names by copying their file from `packages/svg/icons/`
- `fmicon_example/settings.py` has the `icons` app, `templates/`, and `STATICFILES_DIRS` set up
