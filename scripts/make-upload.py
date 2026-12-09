"""Builds the Hostinger upload package from a fresh `npm run build`.

    npm run build
    python scripts/make-upload.py

Creates ../Website Upload/ (only the live site files plus .htaccess) and
../Website Upload.zip (the same files at the top level of the zip).
"""
import os
import re
import shutil
import sys
import zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
PROJECT = os.path.dirname(HERE)
DIST = os.path.join(PROJECT, "dist")
OUT = os.path.join(os.path.dirname(PROJECT), "Website Upload")
ZIP = OUT + ".zip"

HTACCESS = """# Wall of Creation: settings for Hostinger (Apache / LiteSpeed). Nothing to change here.
DirectoryIndex index.html
Options -Indexes

# /services/design opens the page directly, with no extra redirect to /services/design/
<IfModule mod_dir.c>
DirectorySlash Off
</IfModule>

<IfModule mod_rewrite.c>
RewriteEngine On

# Walls that are not open yet: send anyone with an old link to the Walls page
RewriteRule ^walls/(iot|asset-management)/?$ /walls [R=301,L]

# Any other page address that does not exist goes to the home page
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_URI} !\\.[A-Za-z0-9]+$
RewriteRule ^ / [R=302,L]
</IfModule>

<IfModule mod_mime.c>
AddType image/webp .webp
AddType video/mp4 .mp4
AddType image/svg+xml .svg
AddType font/woff2 .woff2
</IfModule>

# Faster loading: compress text files
<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/css text/plain text/xml application/javascript application/json application/xml image/svg+xml
</IfModule>

# Faster repeat visits: keep files in the browser, but always check the pages themselves
<IfModule mod_expires.c>
ExpiresActive On
ExpiresByType text/html "access plus 0 seconds"
ExpiresByType text/css "access plus 1 year"
ExpiresByType application/javascript "access plus 1 year"
ExpiresByType font/woff2 "access plus 1 year"
ExpiresByType image/webp "access plus 30 days"
ExpiresByType image/jpeg "access plus 30 days"
ExpiresByType image/png "access plus 30 days"
ExpiresByType image/svg+xml "access plus 30 days"
ExpiresByType video/mp4 "access plus 30 days"
</IfModule>
"""

if not os.path.isfile(os.path.join(DIST, "index.html")):
    sys.exit("dist/index.html not found: run `npm run build` first")

# Text the site actually loads, to find media that nothing refers to
# (files are referenced by their full path, such as /video/hero-walls.mp4).
text = ""
for root, _, files in os.walk(DIST):
    for f in files:
        if f.endswith((".html", ".js", ".css", ".txt", ".xml")):
            with open(os.path.join(root, f), encoding="utf8", errors="ignore") as fh:
                text += fh.read()

if os.path.isdir(OUT):
    shutil.rmtree(OUT)
skipped = 0
for root, _, files in os.walk(DIST):
    for f in files:
        src = os.path.join(root, f)
        rel = os.path.relpath(src, DIST)
        if re.match(r"(img|video|sekora)[\\/]", rel) and not f.endswith(".html") and ("/" + rel.replace(os.sep, "/")) not in text:
            skipped += 1
            continue
        dst = os.path.join(OUT, rel)
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        shutil.copy2(src, dst)

with open(os.path.join(OUT, ".htaccess"), "w", encoding="utf8", newline="\n") as fh:
    fh.write(HTACCESS)

if os.path.exists(ZIP):
    os.remove(ZIP)
with zipfile.ZipFile(ZIP, "w", zipfile.ZIP_DEFLATED) as z:
    for root, _, files in os.walk(OUT):
        for f in sorted(files):
            full = os.path.join(root, f)
            z.write(full, os.path.relpath(full, OUT).replace(os.sep, "/"))

n = sum(len(f) for _, _, f in os.walk(OUT))
print(f"{n} files ({skipped} unused media left out) -> {OUT}")
print(f"zip {os.path.getsize(ZIP) / 1e6:.1f} MB -> {ZIP}")
