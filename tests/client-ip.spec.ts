import { expect, test } from '@playwright/test'
import { clientIp } from '../src/lib/api-rate-limit'

// The rate-limit key: CloudFront's viewer address minus the port, IPv6 included.
function req(addr?: string): Request {
  return new Request('https://example.test/', {
    headers: addr ? { 'cloudfront-viewer-address': addr } : {},
  })
}

test('clientIp strips the port from IPv4 and IPv6 viewer addresses', () => {
  expect(clientIp(req('203.0.113.7:51234'))).toBe('203.0.113.7')
  expect(clientIp(req('2001:db8::1:443'))).toBe('2001:db8::1')
})

test('clientIp ignores client-settable headers and returns null without the viewer address', () => {
  const r = new Request('https://example.test/', {
    headers: { 'x-real-ip': '1.2.3.4', 'x-forwarded-for': '1.2.3.4' },
  })
  expect(clientIp(r)).toBeNull()
  expect(clientIp(req())).toBeNull()
})
