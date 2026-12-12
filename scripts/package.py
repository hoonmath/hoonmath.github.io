"""Create a public-site ZIP and a source ZIP without credentials or local tools."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import sys
sys.path.insert(0, str(Path(__file__).resolve().parent))
from build import ROOT, PUBLIC_FILES, PUBLIC_FOLDERS


def package():
    artifacts = ROOT / 'artifacts'
    artifacts.mkdir(exist_ok=True)
    public_zip = artifacts / 'hoonmath-public-site.zip'
    with ZipFile(public_zip, 'w', ZIP_DEFLATED) as archive:
        # This buildless site can be packaged directly from its public allowlist.
        # Avoid deleting a dist directory that may be open in Explorer or syncing.
        for name in PUBLIC_FILES:
            archive.write(ROOT / name, name)
        for folder in PUBLIC_FOLDERS:
            for file in sorted((ROOT / folder).rglob('*')):
                if file.is_file():
                    archive.write(file, file.relative_to(ROOT).as_posix())
    source_zip = artifacts / 'hoonmath-source.zip'
    files = ['index.html', '404.html', 'robots.txt', 'sitemap.xml', '.nojekyll', '.gitignore', 'README.md']
    folders = ['assets', 'student', 'scripts', 'docs', '.github']
    with ZipFile(source_zip, 'w', ZIP_DEFLATED) as archive:
        for name in files:
            archive.write(ROOT / name, name)
        for folder in folders:
            for file in sorted((ROOT / folder).rglob('*')):
                if file.is_file() and '__pycache__' not in file.parts and file.suffix != '.pyc':
                    archive.write(file, file.relative_to(ROOT).as_posix())
    print(f'Public ZIP: {public_zip}')
    print(f'Source ZIP: {source_zip}')


if __name__ == '__main__':
    package()
