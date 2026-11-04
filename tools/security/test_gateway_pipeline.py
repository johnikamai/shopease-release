"""Exercise the networking oracle with bounded loopback HTTP fixtures."""
import contextlib, http.client, importlib.util, json, socket, threading, unittest
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
spec=importlib.util.spec_from_file_location('pipeline',Path(__file__).with_name('verify_gateway_pipeline.py'))
pipeline=importlib.util.module_from_spec(spec);spec.loader.exec_module(pipeline)

@contextlib.contextmanager
def fixture(mode='normal'):
    class Server(ThreadingHTTPServer):
        def handle_error(self,*args): pass  # Expected fixture disconnects, no log noise.
    class Handler(BaseHTTPRequestHandler):
        protocol_version='HTTP/1.1'
        def setup(self):
            super().setup();self.served=0
        def log_message(self,*args): pass
        def do_GET(self):
            self.served+=1
            if mode=='abrupt':
                self.close_connection=True;return
            body=json.dumps({'status':'DOWN' if mode=='down' else 'UP'}).encode()
            if mode=='oversize':body=b'x'*(pipeline.MAX_BODY+1)
            if mode=='bad-json':body=b'not json'
            self.send_response(500 if mode=='error' else 200)
            self.send_header('X-ShopEase-Backend','wrong-service' if mode=='wrong-owner' else 'auth-service')
            self.send_header('Content-Length',str(len(body)+5 if mode=='partial' else len(body)))
            if mode=='partial' or (mode=='early-close' and self.served==2):
                self.send_header('Connection','close');self.close_connection=True
            self.end_headers();self.wfile.write(body);self.wfile.flush()
    server=Server(('127.0.0.1',0),Handler)
    thread=threading.Thread(target=server.serve_forever,daemon=True);thread.start()
    try:yield server.server_address
    finally:server.shutdown();server.server_close();thread.join(timeout=2)

class PipelineTests(unittest.TestCase):
    def test_keepalive_requires_all_32(self):
        with fixture() as address:r=pipeline.probe(*address)
        self.assertEqual((r['completedResponses'],r['initialResponses'],r['sequentialSafeGetRetries']),(32,32,0))
    def test_declared_close_recovers_only_outstanding_gets(self):
        with fixture('early-close') as address:r=pipeline.probe(*address,close_last=True)
        self.assertEqual((r['initialResponses'],r['sequentialSafeGetRetries'],r['completedResponses']),(2,30,32))
        self.assertLessEqual(r['transmittedRequests'],63)
    def test_strict_original_expectation_still_fails(self):
        with fixture('early-close') as address:
            with self.assertRaises(pipeline.PipelineExpectationError):pipeline.probe(*address,close_last=True,strict=True)
    def test_keepalive_does_not_silently_accept_partial_pipeline(self):
        with fixture('early-close') as address:
            with self.assertRaises(pipeline.PipelineExpectationError):pipeline.probe(*address)
    def check_rejected(self,mode,error):
        with fixture(mode) as address:
            with self.assertRaises(error):pipeline.probe(*address,close_last=True)
    def test_wrong_owner_fails(self):self.check_rejected('wrong-owner',pipeline.PipelineExpectationError)
    def test_non_200_fails(self):self.check_rejected('error',pipeline.PipelineExpectationError)
    def test_down_health_fails(self):self.check_rejected('down',pipeline.PipelineExpectationError)
    def test_partial_body_fails(self):self.check_rejected('partial',http.client.IncompleteRead)
    def test_oversized_body_fails(self):self.check_rejected('oversize',pipeline.PipelineExpectationError)
    def test_invalid_json_fails(self):self.check_rejected('bad-json',json.JSONDecodeError)
    def test_unannounced_disconnect_fails(self):self.check_rejected('abrupt',http.client.RemoteDisconnected)
    def test_cli_refuses_original_or_remote_targets(self):
        for url in ['http://localhost:8080','https://localhost:9080','http://example.com:9080','http://user@localhost:9080','http://localhost:9080/api','http://localhost:9080?test=1']:
            with self.subTest(url=url),self.assertRaises(ValueError):pipeline.validate_target({'SHOPEASE_ISOLATED_TESTS':'1','API_URL':url})
    def test_cli_requires_isolation_acknowledgement(self):
        with self.assertRaises(ValueError):pipeline.validate_target({'API_URL':'http://localhost:9080'})

if __name__=='__main__':unittest.main()
