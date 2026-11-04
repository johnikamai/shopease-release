"""Regression checks against false-green dependency audit results; no external requests."""
import contextlib
import io
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch
import audit_maven as audit


class AuditFailureTests(unittest.TestCase):
    def test_partial_module_inventory_is_rejected(self):
        with tempfile.TemporaryDirectory() as directory:
            Path(directory,'auth-service.json').write_text(json.dumps({'groupId':'com.ecommerce','artifactId':'auth-service','version':'1','children':[]}),encoding='utf-8')
            with self.assertRaisesRegex(ValueError,'ten'):
                audit.inventory(directory)
            for module in ['service-common','auth-service','product-service','order-service','payment-service','notification-service','recommendation-service','discovery-server','api-gateway','backend']:
                Path(directory,module+'.json').write_text(json.dumps({'groupId':'com.ecommerce','artifactId':'auth-service','version':'1','children':[{'groupId':'example','artifactId':'fixture','version':'1'}]}),encoding='utf-8')
            with self.assertRaisesRegex(ValueError,'identity'):
                audit.inventory(directory)

    def test_incomplete_batch_response_cannot_pass(self):
        with patch.object(audit,'request',return_value={'results':[]}):
            with self.assertRaisesRegex(ValueError,'Incomplete'):
                audit.scan([{'name':'example:artifact','version':'1','modules':{}}])

    def test_second_page_findings_are_retained(self):
        row={'name':'example:artifact','version':'1','modules':{}}
        responses=[{'results':[{'next_page_token':'second'}]},
                   {'results':[{'vulns':[{'id':'GHSA-test'}]}]},
                   {'id':'GHSA-test','summary':'fixture'}]
        with patch.object(audit,'request',side_effect=responses) as request:
            result=audit.scan([row])
        self.assertEqual(result[0]['id'],'GHSA-test')
        self.assertEqual(request.call_args_list[1].args[1]['queries'][0]['page_token'],'second')

    def test_network_failure_is_incomplete_and_nonzero(self):
        with tempfile.TemporaryDirectory() as directory:
            output=Path(directory,'report.json')
            args=['audit','--trees',directory,'--output',str(output)]
            with patch('sys.argv',args),patch.object(audit,'inventory',return_value=[{'name':'example:artifact','version':'1'}]),patch.object(audit,'scan',side_effect=TimeoutError('fixture timeout')),contextlib.redirect_stderr(io.StringIO()):
                self.assertEqual(audit.main(),2)
            self.assertFalse(json.loads(output.read_text(encoding='utf-8'))['complete'])


if __name__=='__main__':
    unittest.main()
