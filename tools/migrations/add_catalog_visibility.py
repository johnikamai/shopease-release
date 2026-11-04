"""Add a reversible storefront visibility flag. No rows, prices or history are removed.
Plan is the default. Apply only after a verified backup of the named destination.
"""
import argparse
import os
import pathlib
import shutil
import subprocess

ROOT = pathlib.Path(__file__).resolve().parents[2]

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--apply', action='store_true')
    args = parser.parse_args()
    env = os.environ.copy()
    password = env.get('DB_PASSWORD')
    if password is None:
        for line in (ROOT / '.local/application.properties').read_text(encoding='utf-8-sig').splitlines():
            if line.startswith('spring.datasource.password='): password = line.split('=',1)[1]
    env['MYSQL_PWD'] = password or ''
    command = [shutil.which('mysql') or 'mysql','-h',env.get('DB_HOST','127.0.0.1'),'-P',env.get('DB_PORT','3306'),
               '-u',env.get('DB_USERNAME','root'),'--batch','--skip-column-names']
    if env.get('DB_SSL_MODE'): command += ['--ssl-mode='+env['DB_SSL_MODE']]
    if env.get('DB_SSL_CA'): command += ['--ssl-ca='+env['DB_SSL_CA']]
    def sql(query):
        result = subprocess.run(command+['-e',query],env=env,capture_output=True,text=True,check=True)
        return result.stdout.strip()
    exists=sql("SELECT COUNT(*) FROM information_schema.columns WHERE table_schema='shopease_product' AND table_name='products' AND column_name='storefront_hidden'")
    if exists == '0':
        statement='ALTER TABLE shopease_product.products ADD COLUMN storefront_hidden BIT NOT NULL DEFAULT 0'
        print(('APPLY ' if args.apply else 'PLAN ')+statement)
        if args.apply: sql(statement)
    print('Catalogue visibility checked; default preserves visibility of every existing product.')

if __name__ == '__main__': main()
