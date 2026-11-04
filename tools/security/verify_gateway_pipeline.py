"""Bounded HTTP/1.1 persistence and declared-close recovery regression.
Only safe GET /api/health requests are used. No mutation is ever replayed.
RFC 9112 sections 9.3.1, 9.3.2 and 9.6 allow server closure and safe recovery.
--strict-one-connection retains the original, stronger diagnostic expectation.
This functional test is not a DoS exploit or independent proof of a CVE fix.
"""
import argparse
from contextlib import closing
import http.client
import json
import os
import socket
from urllib.parse import urlsplit

COUNT = 32
MAX_BODY = 16384

class UnbufferedSocket:
    # Keep each HTTPResponse from reading ahead into the following response.
    def __init__(self, connection): self.connection = connection
    def makefile(self, *args): return self.connection.makefile('rb', buffering=0)

class PipelineExpectationError(AssertionError):
    pass

def validate_target(environment):
    if environment.get('SHOPEASE_ISOLATED_TESTS') != '1':
        raise ValueError('Isolated-test acknowledgement required')
    target = urlsplit(environment.get('API_URL', ''))
    if target.scheme != 'http' or target.hostname not in ('localhost', '127.0.0.1') or target.port != 9080 or target.username or target.password or target.query or target.fragment or target.path not in ('', '/'):
        raise ValueError('Only the separate loopback Gateway on 9080 is permitted')
    return target

def checked_response(response, owner):
    # Read the complete framed body before considering a response successful.
    body = response.read(MAX_BODY + 1)
    if response.length not in (None, 0):
        raise http.client.IncompleteRead(body, response.length)
    if len(body) > MAX_BODY or response.read(1):
        raise PipelineExpectationError('Response body exceeds the bounded limit')
    if response.status != 200 or response.getheader('X-ShopEase-Backend') != owner:
        raise PipelineExpectationError('Unexpected status or service owner')
    payload = json.loads(body)
    if payload.get('status') != 'UP':
        raise PipelineExpectationError('Health response is not UP')
    return len(body)

def probe(host, port, close_last=False, strict=False):
    # host/port injection is used only by isolated unit fixtures; CLI is guarded.
    received = 0
    body_bytes = 0
    close_after = None
    requests = b''.join((f'GET /api/health HTTP/1.1\r\nHost: {host}:{port}\r\nConnection: ' +
        ('close' if close_last and n == COUNT - 1 else 'keep-alive') + '\r\n\r\n').encode('ascii') for n in range(COUNT))
    with socket.create_connection((host, port), timeout=20) as connection:
        connection.sendall(requests)
        for _ in range(COUNT):
            with http.client.HTTPResponse(UnbufferedSocket(connection)) as response:
                response.begin()  # An unexplained EOF, timeout or bad frame fails.
                body_bytes += checked_response(response, 'auth-service')
                received += 1
                if response.will_close:
                    close_after = received
                    break  # Honor the server's close instead of reading past it.
    initial = received
    if received < COUNT:
        if strict or not close_last or close_after is None:
            raise PipelineExpectationError(f'Only {received}/{COUNT} responses on the initial connection')
        # RFC 9112 9.3.2: after pipeline failure do not immediately pipeline again.
        # Only the outstanding safe GETs are retried sequentially. At most 63
        # requests are transmitted, with 32 complete responses required overall.
        with closing(http.client.HTTPConnection(host, port, timeout=20)) as client:
            for n in range(received, COUNT):
                client.request('GET', '/api/health', headers={'Connection': 'close' if n == COUNT - 1 else 'keep-alive'})
                with client.getresponse() as response:
                    body_bytes += checked_response(response, 'auth-service')
                    received += 1
    if received != COUNT:
        raise PipelineExpectationError('Not all health requests completed')
    return {'result': 'PASS', 'mode': 'close-last' if close_last else 'keep-alive',
        'initialResponses': initial, 'serverCloseAfter': close_after,
        'sequentialSafeGetRetries': COUNT - initial, 'completedResponses': received,
        'transmittedRequests': COUNT + COUNT - initial, 'bodyBytes': body_bytes,
        'strictOneConnection': strict,
        'limitation': 'Functional regression only; vendor fixed version is CVE patch evidence'}

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--close-last', action='store_true')
    parser.add_argument('--strict-one-connection', action='store_true')
    args = parser.parse_args()
    target = validate_target(os.environ)
    print(json.dumps(probe(target.hostname, target.port, args.close_last, args.strict_one_connection)))

if __name__ == '__main__': main()
