# Refreshes the IMG_SIZES map at the top of data.js after adding or removing photos.
import glob, json, os
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__))
root = os.path.dirname(here)
paths = glob.glob(os.path.join(root, "images/*/thumbs/*.jpg")) + glob.glob(os.path.join(root, "images/about/*.jpg"))
sizes = {os.path.relpath(p, root): list(Image.open(p).size) for p in sorted(paths)}
f = os.path.join(here, "data.js")
s = open(f).read()
i = s.index("const IMG_SIZES = "); j = s.index(";\n", i)
open(f, "w").write(s[:i] + "const IMG_SIZES = " + json.dumps(sizes, separators=(",", ":")) + s[j:])
print(len(sizes), "image sizes written")
