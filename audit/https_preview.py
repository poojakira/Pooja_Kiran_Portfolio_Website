"""Serve the current export on loopback with the CI runner's temporary certificate."""

from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import ssl


if __name__ == "__main__":
    temp = Path(os.environ["RUNNER_TEMP"])
    tls = ssl.create_default_context(ssl.Purpose.CLIENT_AUTH)
    tls.minimum_version = ssl.TLSVersion.TLSv1_2
    tls.load_cert_chain(temp / "preview.crt", temp / "key.pem")
    handler = partial(SimpleHTTPRequestHandler, directory=str(temp / "portfolio-preview"))
    with ThreadingHTTPServer(("127.0.0.1", 8766), handler) as server:
        server.socket = tls.wrap_socket(server.socket, server_side=True)
        server.serve_forever()
