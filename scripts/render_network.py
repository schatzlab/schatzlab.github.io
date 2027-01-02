"""Export the map canvas using headless Chrome, with no browser extensions."""

from pathlib import Path
import base64, os, re, shutil, subprocess, tempfile


def render():
    root = Path(__file__).resolve().parents[1] / "v2"
    chrome = (
        os.environ.get("CHROME")
        or shutil.which("chromium")
        or shutil.which("google-chrome")
        or "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    )
    with tempfile.TemporaryDirectory() as profile:
        output = subprocess.check_output(
            [
                chrome,
                "--headless",
                "--disable-gpu",
                "--disable-background-networking",
                "--user-data-dir=" + profile,
                "--window-size=2400,1100",
                "--dump-dom",
                (root / "publications/network/index.html").as_uri() + "?snapshot",
            ],
            timeout=60,
        )
    match = re.search(rb"data:image/webp;base64,([a-zA-Z0-9+/=]+)", output)
    if not match:
        raise RuntimeError("Map did not render")
    (root / "images/network.webp").write_bytes(base64.b64decode(match[1]))


if __name__ == "__main__":
    render()
