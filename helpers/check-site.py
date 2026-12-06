"""Run the browser checks against the published files at a project-site URL."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os
import shutil
import subprocess
import sys
import tempfile
import threading


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


helpers = Path(__file__).resolve().parent
with tempfile.TemporaryDirectory() as root:
    shutil.copytree(helpers.parent / "docs", Path(root) / "schroedinger")
    handler = partial(Handler, directory=root)
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        url = f"http://127.0.0.1:{server.server_port}/schroedinger/"
        threading.Thread(target=server.serve_forever, daemon=True).start()
        try:
            result = subprocess.run(["node", "check.mjs", *sys.argv[1:]], cwd=helpers,
                                    env={**os.environ, "SCHROEDINGER_TEST_URL": url})
        finally:
            server.shutdown()
        sys.exit(result.returncode)
