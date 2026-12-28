"""Private candidate builder for the learning-rooms brand layer. Reads an exact git ref, writes only to --out.
Usage: python3 apply-learning-brand.py --repo <checkout> --ref <sha> --css <learning-brand.css> --out <dir>
What it changes in each of the 80 room pages (4 rooms x 20 editions):
  1. adds three stylesheet links after the existing navigation-groups link: /field/fonts.css, /field/brand.css, /learning-media/learning-brand.css
  2. gives every <img> that points at /learning-media/ its real width and height (prevents layout shift)
  3. makes the above-fold hero image on the negotiation and public-speaking pages load eagerly with high priority
Nothing else is touched: no copy, alt text, ids, scripts, navigation, canonical or hreflang links.
Exit codes: 0 success, 2 a stated problem (bad ref, missing file, unreadable image, failed invariant, write error).
The manifest is written last, so a run that stops early never leaves a manifest behind.
"""
from pathlib import Path
import argparse, hashlib, io, json, re, subprocess, sys

LOCALES = ['', 'ar', 'es', 'fr', 'it', 'pt', 'cs', 'hi', 'ur', 'ru', 'tr', 'zh-hans', 'zh-hant', 'ja', 'ko', 'de', 'fa', 'la', 'eo', 'tok']
ROOMS = ['negotiation', 'philosophers', 'public-speaking', 'salon']
LINKS = '<link href="/field/fonts.css" rel="stylesheet"/><link href="/field/brand.css" rel="stylesheet"/><link href="/learning-media/learning-brand.css" rel="stylesheet"/>'
HERO = {'negotiation': '/learning-media/negotiation/negotiation.webp', 'public-speaking': '/learning-media/public-speaking/speaking.webp'}


class BuildError(Exception):
    """A problem the person running the script can act on."""


def git_show(repo, ref, path):
    try:
        return subprocess.check_output(['git', '-C', str(repo), 'show', ref + ':' + path], stderr=subprocess.PIPE)
    except FileNotFoundError:
        raise BuildError('git is not installed or not on PATH')
    except subprocess.CalledProcessError as e:
        detail = e.stderr.decode('utf-8', 'replace').strip().splitlines()[-1:] or ['no message from git']
        raise BuildError('cannot read %s at %s from %s: %s' % (path, ref, repo, detail[0]))


def image_size(repo, ref, src, cache):
    if src not in cache:
        try:
            from PIL import Image
        except ImportError:
            raise BuildError('Pillow is required to read image sizes (pip install pillow)')
        data = git_show(repo, ref, src.lstrip('/'))
        try:
            cache[src] = Image.open(io.BytesIO(data)).size
        except Exception as e:  # Pillow raises several types for unreadable images
            raise BuildError('cannot read image size of %s: %s' % (src, e))
    return cache[src]


def fix_img(tag, room, size_of):
    m = re.search(r'\bsrc="(/learning-media/[^"]+\.(?:webp|jpg|jpeg|png))"', tag)
    if not m:
        return tag, 0
    src = m.group(1); w, h = size_of(src); before = tag
    tag = re.sub(r'\s(?:width|height)="[^"]*"', '', tag)
    tag = tag.replace('<img', '<img width="%d" height="%d"' % (w, h), 1)
    if HERO.get(room) == src:
        tag = re.sub(r'\sloading="[^"]*"', '', tag)
        tag = re.sub(r'\sfetchpriority="[^"]*"', '', tag)
        tag = tag.replace('<img', '<img fetchpriority="high" loading="eager"', 1)
    return tag, int(tag != before)


def require(condition, path, message):
    if not condition:
        raise BuildError('%s: %s' % (path, message))


def write_bytes(path, data):
    try:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(data)
    except OSError as e:
        raise BuildError('cannot write %s: %s' % (path, e))


def build(repo, ref, css_path, out):
    if out == repo or repo in out.parents:
        raise BuildError('--out must be outside the source checkout; nothing was written')
    if not repo.is_dir():
        raise BuildError('--repo is not a folder: %s' % repo)
    try:
        css = css_path.read_bytes()
    except OSError as e:
        raise BuildError('cannot read the stylesheet %s: %s' % (css_path, e))

    sizes = {}
    size_of = lambda src: image_size(repo, ref, src, sizes)
    strip = lambda x: re.sub(r'<img\b[^>]*>', '<img>', x.replace(LINKS, ''))
    manifest = {}; totals = {'pages': 0, 'img_tags_changed': 0}

    for loc in LOCALES:
        for room in ROOMS:
            path = (loc + '/' if loc else '') + room + '/index.html'
            raw = git_show(repo, ref, path)
            try:
                s = raw.decode('utf-8')
            except UnicodeDecodeError as e:
                raise BuildError('%s is not valid UTF-8: %s' % (path, e))
            anchors = re.findall(r'<link[^>]*navigation-groups\.css[^>]*>', s)
            require(len(anchors) == 1, path, 'expected exactly one navigation-groups stylesheet link, found %d' % len(anchors))
            require('learning-brand.css' not in s, path, 'the brand layer is already applied at this ref')
            require(s.count('id="learning-main"') == 1, path, 'expected exactly one learning-main landmark')
            t = s.replace(anchors[0], anchors[0] + LINKS, 1)
            changed = [0]
            def repl(m):
                new, c = fix_img(m.group(0), room, size_of); changed[0] += c; return new
            t = re.sub(r'<img\b[^>]*>', repl, t)
            # invariant: outside img tags and the three added links, the page is byte-identical
            require(strip(t) == strip(s), path, 'unexpected difference outside img tags and the three links')
            write_bytes(out / path, t.encode('utf-8'))
            manifest[path] = {'base_sha256': hashlib.sha256(raw).hexdigest(), 'candidate_sha256': hashlib.sha256(t.encode('utf-8')).hexdigest(), 'img_tags_changed': changed[0]}
            totals['pages'] += 1; totals['img_tags_changed'] += changed[0]

    write_bytes(out / 'learning-media' / 'learning-brand.css', css)
    manifest['learning-media/learning-brand.css'] = {'base_sha256': None, 'candidate_sha256': hashlib.sha256(css).hexdigest()}
    write_bytes(out / 'manifest.json', json.dumps({'ref': ref, 'totals': totals, 'files': manifest}, ensure_ascii=False, indent=1).encode('utf-8'))
    return totals


def main():
    p = argparse.ArgumentParser(description='Build private candidate room pages with the brand layer applied.')
    p.add_argument('--repo', required=True)
    p.add_argument('--ref', required=True)
    p.add_argument('--css', required=True)
    p.add_argument('--out', required=True)
    a = p.parse_args()
    try:
        totals = build(Path(a.repo).resolve(), a.ref, Path(a.css).resolve(), Path(a.out).resolve())
    except BuildError as e:
        print('Stopped: %s' % e, file=sys.stderr)
        return 2
    print('Prepared', totals['pages'], 'room pages and 1 stylesheet;', totals['img_tags_changed'], 'img tags given real dimensions. Source checkout untouched; nothing published.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
