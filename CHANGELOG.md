# Changelog

## 0.3.0 (unreleased)

- Cancel server-side Flight streams when a client stops reading early.
- Export generated Flight message and enum values at runtime.

## 0.2.0

- Add endpoint-specific credentials, metadata, TLS, and channel settings for
  remote locations, and reject redirects that could forward metadata.
- Add a Flight descriptor option for `DoExchange` batch streams and improve
  cancellation and cleanup when input sources stall.
- Verify Flight streaming compatibility with Apache PyArrow in both directions.
