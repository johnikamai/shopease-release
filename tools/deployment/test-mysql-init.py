"""Check sourced MySQL initialization without connecting to any database."""
from pathlib import Path
import os
import shutil
import subprocess
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[2]
BASH = Path(r'C:\Program Files\Git\bin\bash.exe') if os.name == 'nt' else Path(shutil.which('bash') or '/missing-bash')
OWNERS = ['AUTH', 'PRODUCT', 'ORDER', 'PAYMENT', 'NOTIFICATION', 'RECOMMENDATION']


class SourcedInitializerTests(unittest.TestCase):
    def run_init(self, changes=None):
        self.assertTrue(BASH.exists(), 'Bash is required; do not skip initializer verification')
        env = os.environ.copy()
        env.update({name + '_DB_PASSWORD': 'A' * 48 for name in OWNERS})
        env['MYSQL_ROOT_PASSWORD'] = 'test-root-only'
        env.update(changes or {})
        with tempfile.TemporaryDirectory(dir=ROOT / '.local/tmp') as directory:
            output = Path(directory) / 'sql.txt'
            env['INIT_TEST_OUTPUT'] = output.as_posix()
            script = '''
set +e +u
export MYSQL_PWD=caller-value
mysql() { cat >> "$INIT_TEST_OUTPUT"; }
export -f mysql
before=$-
source deploy/mysql/10-owned-schemas.sh
status=$?
test "$before" = "$-" || exit 91
test "$MYSQL_PWD" = caller-value || exit 92
# Oracle's entrypoint reads this optional variable after sourcing scripts.
test -z "$MYSQL_ONETIME_PASSWORD" || exit 93
exit "$status"
'''
            env.pop('MYSQL_ONETIME_PASSWORD', None)
            result = subprocess.run([str(BASH), '-c', script], cwd=ROOT, env=env, capture_output=True, text=True)
            return result, output.read_text() if output.exists() else ''

    def test_sources_without_leaking_options_or_environment(self):
        result, sql = self.run_init()
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(sql.count('CREATE DATABASE IF NOT EXISTS'), 6)
        self.assertEqual(sql.count('GRANT SELECT, INSERT, UPDATE, DELETE'), 6)
        for owner in OWNERS:
            self.assertIn('ON shopease_' + owner.lower() + '.*', sql)

    def test_rejects_unsafe_password_without_sql_or_option_leak(self):
        result, sql = self.run_init({'AUTH_DB_PASSWORD': "invalid'password"})
        self.assertEqual(result.returncode, 2)
        self.assertEqual(sql, '')

    def test_missing_root_stops_before_sql(self):
        result, sql = self.run_init({'MYSQL_ROOT_PASSWORD': ''})
        self.assertNotEqual(result.returncode, 0)
        self.assertNotIn(result.returncode, [91, 92, 93])
        self.assertEqual(sql, '')


if __name__ == '__main__':
    (ROOT / '.local/tmp').mkdir(parents=True, exist_ok=True)
    unittest.main()
