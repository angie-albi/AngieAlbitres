import re
from pathlib import Path

p = Path(r"c:\Users\angie\Documents\GITHUB\SitoCurriculum\index.html")
html = p.read_text(encoding="utf-8")
start = html.index('id="stack"')
end = html.index("</section>", start)
stack = html[start:end]
lis = re.findall(r'<li>\s*<span class="logo".*?</li>', stack, re.S)
items = {}
for li in lis:
    m = re.search(r'data-i18n="(stack\.[^"]+)"', li)
    items[m.group(1)] = li.strip()

frameworks = [
    "stack.spring", "stack.laravel", "stack.node", "stack.express",
    "stack.postgres", "stack.mysql", "stack.sqlite", "stack.bootstrap",
]
tools = ["stack.docker", "stack.git", "stack.gitlab", "stack.maven", "stack.junit"]
missing = [k for k in frameworks + tools if k not in items]
if missing:
    raise SystemExit("missing " + ", ".join(missing))


def panel(comment, title_key, title, keys):
    body = "\n".join("              " + items[k] for k in keys)
    return (
        f"          {comment}\n"
        f"          <article class=\"panel\">\n"
        f"            <h3 data-i18n=\"{title_key}\">{title}</h3>\n"
        f"            <ul class=\"tech-list\">\n"
        f"{body}\n"
        f"            </ul>\n"
        f"          </article>"
    )


new_panels = (
    panel(
        "<!-- Pannello 2: Framework e Database -->",
        "stack.frameworks",
        "Framework &amp; Database",
        frameworks,
    )
    + "\n\n"
    + panel(
        "<!-- Pannello 3: Strumenti di sviluppo, containerizzazione e testing -->",
        "stack.tools",
        "Strumenti &amp; Testing",
        tools,
    )
)

pattern = re.compile(
    r"          <!-- Pannello 2: Framework e Database -->.*?(?=\n        </div>\n      </div>\n)",
    re.S,
)
updated, n = pattern.subn(new_panels + "\n", stack, count=1)
if n != 1:
    raise SystemExit(f"replace count {n}")
html = html[:start] + updated + html[end:]
if html.count('data-i18n="stack.tools"') != 1:
    raise SystemExit("tools headings: " + str(html.count('data-i18n="stack.tools"')))
if html.count('data-i18n="stack.postgres"') != 1:
    raise SystemExit("postgres count: " + str(html.count('data-i18n="stack.postgres"')))
p.write_text(html, encoding="utf-8", newline="\n")
print("ok", html.count('data-i18n="stack.maven"'))
