"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const template = fs.readFileSync(path.join(__dirname, "../nginx.conf.template"), "utf8");
const location = (marker) => template.split(marker + " {\n")[1].split("\n }")[0];

test("NextVoice substitutes only proxy transport failures, preserving API statuses", () => {
  const route = location("location /api/nextvoice/");
  assert.match(route, /set \$upstream \$\{NEXTVOICE_API_URL\};/);
  assert.match(route, /proxy_pass \$upstream;/);
  assert.match(route, /proxy_intercept_errors on;/);
  assert.deepEqual(route.match(/error_page [^;]+;/g), [
    "error_page 502 504 = @nextvoice_unavailable;",
  ]);
});
test("the NextVoice fallback is a fixed uncached JSON 503, not a success page", () => {
  const fallback = location("location @nextvoice_unavailable");
  assert.match(fallback, /default_type application\/json;/);
  assert.match(fallback, /add_header Cache-Control no-store always;/);
  assert.match(fallback, /return 503 '\{"error":"nextvoice_unavailable"\}';/);
  assert.doesNotMatch(fallback, /proxy_pass|\$upstream|\$request/);
});
