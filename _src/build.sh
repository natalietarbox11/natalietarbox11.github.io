#!/bin/sh
# Rebuilds ../index.html from the source pieces in this folder.
set -e
cd "$(dirname "$0")"
mkdir -p site
python3 update_sizes.py
python3 patch_template.py
python3 assemble.py
cp site/index.html ../index.html
rm -rf site template.html template_story.html
echo "Built ../index.html"
