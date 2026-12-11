"""Genera los PDF del CV (ES y EN) a partir de cv.html, que lee js/data.js.

Uso, desde la carpeta de la web:   python tools/cv_pdf.py
Salida: assets/cv/Nil-Ramos-Diaz-CV-ES.pdf y ...-EN.pdf (se sobrescriben: son siempre la versión actual).
Necesita Microsoft Edge o Google Chrome (modo headless); no instala nada.
"""
import os, shutil, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CANDIDATOS = ['msedge', 'chrome', 'google-chrome', 'chromium',
              r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
              r'C:\Program Files\Microsoft\Edge\Application\msedge.exe',
              r'C:\Program Files\Google\Chrome\Application\chrome.exe',
              '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome']


def navegador():
    for c in CANDIDATOS:
        p = shutil.which(c) or (c if os.path.exists(c) else None)
        if p:
            return p
    sys.exit('No encuentro Edge ni Chrome.')


def main():
    nav = navegador()
    url = 'file:///' + os.path.join(ROOT, 'cv.html').replace('\\', '/').replace(' ', '%20')
    perfil = tempfile.mkdtemp(prefix='cvpdf-')
    try:
        for lang in ('es', 'en'):
            out = os.path.join(ROOT, 'assets', 'cv', f'Nil-Ramos-Diaz-CV-{lang.upper()}.pdf')
            os.makedirs(os.path.dirname(out), exist_ok=True)
            subprocess.run([nav, '--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=5000',
                            f'--user-data-dir={perfil}', f'--print-to-pdf={out}', f'{url}?lang={lang}'],
                           check=True, timeout=120, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            print('OK', os.path.relpath(out, ROOT), os.path.getsize(out) // 1024, 'KB')
    finally:
        shutil.rmtree(perfil, ignore_errors=True)


if __name__ == '__main__':
    main()
