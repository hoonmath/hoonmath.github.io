"""Package only public files for GitHub Pages. No third-party dependencies."""
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / 'dist'
PUBLIC_FILES = ('index.html', '404.html', 'robots.txt', 'sitemap.xml', '.nojekyll')
PUBLIC_FOLDERS = ('assets', 'student')


def build():
    # Do not follow an unexpected symlink when cleaning an existing output.
    if OUTPUT.is_symlink() or OUTPUT.resolve().parent != ROOT.resolve():
        raise RuntimeError('Unexpected build output path')
    if OUTPUT.exists():
        shutil.rmtree(OUTPUT)
    OUTPUT.mkdir()
    for name in PUBLIC_FILES:
        shutil.copy2(ROOT / name, OUTPUT / name)
    for name in PUBLIC_FOLDERS:
        shutil.copytree(ROOT / name, OUTPUT / name)
    print(f'Public site prepared: {OUTPUT}')


if __name__ == '__main__':
    build()
