"""Deadline excuse entry: the funniest deadline excuse.

Writes the excuse line to $OUTPUT_DIR/entry.txt (default /output).
Python 3, standard library only.
"""

import os

LINE = "Sorry I'm late, my toddler renamed the file 'poop', deleted it, and laughed like a tiny villain."

out_dir = os.environ.get('OUTPUT_DIR', '/output')
os.makedirs(out_dir, exist_ok=True)
with open(os.path.join(out_dir, 'entry.txt'), 'w') as f:
    f.write(LINE)
