# Support needs map

A mental health tool that starts from the support someone needs instead of a diagnosis.

Live site: https://kniner.github.io/support-needs-map/

To run it locally, open `index.html` in a browser; no build or server needed.

- `data.js`: all the content and the weights linking answers to supports (start here to review)
- `app.js`: the logic
- `style.css`, `index.html`: look and layout

To check the suggestions after changing anything:

```
pip install playwright
playwright install chromium
python tests/personas.py
```

See `CLAUDE.md` for how it works, the scoring, the safety rules and open items.

This is a reflection tool, not medical advice. The links between symptoms and supports are a draft that hasn't been reviewed by clinicians.
