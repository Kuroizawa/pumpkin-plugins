/**
 * The Pumpkin release that integration tests run against. Keep it aligned with the WIT pin in
 * `tools/pumpkin-api/wit.lock.json` and the API version in `tools/pumpkin-api/package.json`, because
 * the server's plugin ABI must match them.
 */
export const PUMPKIN_RELEASE = '0.2.2+26.3-26.60';

/**
 * SHA-256 of each `PUMPKIN_RELEASE` server binary, keyed by asset name and copied from the release's
 * `checksums.sha256`. Update it together with `PUMPKIN_RELEASE`; a stale entry fails the download with
 * a checksum mismatch.
 */
export const PUMPKIN_RELEASE_SHA256: Readonly<Record<string, string>> = {
    'pumpkin-ARM64-Linux': '9882aa350ee8674d12870ee7c9fa6eed387101c32c34a5f3071a9040b1c29fd3',
    'pumpkin-ARM64-Windows.exe': '38748e5f211ef4a6e3191056b1c7b2663d549a978291b34708b49634f4990bf1',
    'pumpkin-ARM64-macOS': 'b9fc3db0dfd41867c60abedc901539ec08da54454d2e8550fbd8e43a1c3447e1',
    'pumpkin-X64-Linux': '3755df414cdece664223388a93421c5c674682f5b9264387416b8a9074cd8d59',
    'pumpkin-X64-Windows.exe': '9a0370da82dd156b88421e74bc87deebdb13601a79b67ef3de0b64e2baae876d',
};
