<p align="center">
  <img src="public/favicon.svg" alt="kodilo" width="72" height="72" />
</p>

<h1 align="center">kodilo</h1>

<p align="center">
  <b>Over 200 developer tools. No sign-up. Nothing leaves your browser.</b><br />
  Format, decode, convert, compare, generate and inspect, from one search box.
</p>

<p align="center">
  <a href="https://techmefr.github.io/kodilo/">Open kodilo</a> ·
  <a href="#whats-in-here">Browse the tools</a> ·
  <a href="https://github.com/techmefr/kodilo/issues/new?template=tool-suggestion.yml">Suggest a tool</a> ·
  <a href="CONTRIBUTING.md">Contribute</a>
</p>

## Why kodilo

Online formatters see every token, key and customer record you paste. kodilo is the opposite: a static site with no backend, so there is nothing to send your data to.

- **Private by design.** Every tool runs client-side. Files, text and keys stay in the tab.
- **Fast to reach.** Press `/` or `⌘K` / `Ctrl K` and search any tool by name, keyword or synonym (`b64`, `k8s`, `tls`).
- **Works offline.** Installable as a PWA; every tool you open keeps working without a network.
- **Shareable.** Copy a link that carries the tool's input in the URL hash, never sent to a server.
- **Accessible.** Every page is audited with axe for WCAG 2.1 AA, in light and dark mode.
- **Open source.** MIT licensed. Read the code, build it yourself.

## The home page

The home page is a landing page: an animated hero with live stats, three looping demos (JSON formatting, secret redaction, hashing), the details that make the tools pleasant to use, a proof that nothing is uploaded, then the full toolbox grouped by category with your pinned and recent tools on top. Hover a tool (tap on touch screens) to see an animated example of what goes in and what comes out, or filter the list by name or keyword. The examples live in `src/data/samples.ts`; add one when you add a tool. Motion respects `prefers-reduced-motion`.

The landing lives in `src/components/landing/`, its styles in `src/styles/landing.css` and its animation logic in `src/scripts/landing.ts`.

## What's in here

**269 tools** in 19 categories. No sign-up, no account, no tracking: every tool runs entirely in your browser.

- Find any tool from the sidebar mega menu or the ⌘K / Ctrl K search. Ideas for new ones are welcome as issues.

### Email (1)

- [Inbox Tester](https://techmefr.github.io/kodilo/tools/inbox-tester/) — Paste an HTML email, pick a client tab, see the render and which CSS features it supports.

### JSON (13)

- [JSON Key Tools](https://techmefr.github.io/kodilo/tools/json-key-tools/) — Sort JSON keys deeply, list every key path, pull the values of a key from anywhere, escape or unescape a JSON string and minify.
- [JSON Schema Generator](https://techmefr.github.io/kodilo/tools/json-schema-generator/) — Infer a draft 2020-12 JSON Schema from a sample document: types, required keys, string formats and merged array items.
- [JSON Formatter & Validator](https://techmefr.github.io/kodilo/tools/json-formatter/) — Format, validate and minify JSON data.
- [JSON to YAML](https://techmefr.github.io/kodilo/tools/json-to-yaml/) — Convert JSON to YAML.
- [JSON to CSV](https://techmefr.github.io/kodilo/tools/json-to-csv/) — Convert JSON arrays to CSV.
- [JSON Diff](https://techmefr.github.io/kodilo/tools/json-diff/) — Compare two JSON documents and highlight what changed.
- [JSON Viewer](https://techmefr.github.io/kodilo/tools/json-viewer/) — Explore a JSON document as a collapsible tree.
- [JSON to TypeScript](https://techmefr.github.io/kodilo/tools/json-to-typescript/) — Generate TypeScript interfaces or types from a JSON sample.
- [JSON Schema Validator](https://techmefr.github.io/kodilo/tools/json-schema-validator/) — Validate JSON against a JSON Schema, or generate a schema from data.
- [JSONPath Tester](https://techmefr.github.io/kodilo/tools/jsonpath-tester/) — Run JSONPath expressions against a JSON document and see every match with its exact path, live as you type.
- [JSON to Zod](https://techmefr.github.io/kodilo/tools/json-to-zod/) — Generate a Zod schema from a JSON sample, with nested objects, arrays and optional keys.
- [JSON to Go](https://techmefr.github.io/kodilo/tools/json-to-go/) — Generate Go structs with json tags from a JSON sample.
- [JSON to OpenAPI Schema](https://techmefr.github.io/kodilo/tools/json-to-openapi-schema/) — Infer an OpenAPI 3.1 component or JSON Schema from JSON samples, with formats.

### HTML / CSS (23)

- [HTML Formatter](https://techmefr.github.io/kodilo/tools/html-formatter/) — Beautify and format HTML code.
- [CSS Formatter & Minifier](https://techmefr.github.io/kodilo/tools/css-formatter/) — Format and minify CSS stylesheets.
- [SVG to JSX, TSX & Vue](https://techmefr.github.io/kodilo/tools/svg-to-component/) — Turn an SVG into a React or Vue component with size and color props.
- [Box Shadow Generator](https://techmefr.github.io/kodilo/tools/box-shadow-generator/) — Generate CSS box-shadow values with a live preview.
- [Gradient Generator](https://techmefr.github.io/kodilo/tools/gradient-generator/) — Generate CSS gradients with a live preview.
- [Aura Gradient Generator](https://techmefr.github.io/kodilo/tools/aura-gradient-generator/) — Layered ambient gradients with blend modes and grain, exported as CSS or PNG.
- [CSS Shape & Mask Generator](https://techmefr.github.io/kodilo/tools/css-shape-mask-generator/) — Clip-path shapes and gradient masks with a live preview, ready to copy.
- [CSS Grid Generator](https://techmefr.github.io/kodilo/tools/css-grid-generator/) — Build a CSS grid layout visually and copy the code.
- [Flexbox Generator](https://techmefr.github.io/kodilo/tools/flexbox-generator/) — Build a CSS flexbox layout visually and copy the code.
- [XML Formatter](https://techmefr.github.io/kodilo/tools/xml-formatter/) — Pretty-print or minify XML and catch well-formedness errors.
- [Code Minifier](https://techmefr.github.io/kodilo/tools/code-minifier/) — Minify JavaScript, CSS or HTML and see how many bytes you saved.
- [CSS clip-path Editor](https://techmefr.github.io/kodilo/tools/clip-path-editor/) — Drag handles to shape a polygon, circle, ellipse or inset clip-path and copy the CSS.
- [CSS Keyframes Generator](https://techmefr.github.io/kodilo/tools/css-keyframes-generator/) — Build @keyframes animations step by step with timing, iteration and a live preview.
- [Media Query Tester](https://techmefr.github.io/kodilo/tools/media-query-tester/) — See which media queries match at any width, orientation, color scheme or pointer, with a live resizable preview.
- [Fluid Clamp Generator](https://techmefr.github.io/kodilo/tools/fluid-clamp-generator/) — Min and max sizes between two viewports turned into CSS clamp() values.
- [Text Shadow Generator](https://techmefr.github.io/kodilo/tools/text-shadow-generator/) — Layered text-shadow for soft, neon, retro or outline type.
- [CSS Filter Generator](https://techmefr.github.io/kodilo/tools/css-filter-generator/) — filter and backdrop-filter functions tuned on a sample image.
- [Border Radius Generator](https://techmefr.github.io/kodilo/tools/border-radius-generator/) — All 8 border-radius values with drag handles for organic shapes.
- [Scrollbar Styler](https://techmefr.github.io/kodilo/tools/scrollbar-styler/) — scrollbar-color and scrollbar-width with a ::-webkit-scrollbar fallback.
- [CSS Triangle Generator](https://techmefr.github.io/kodilo/tools/css-triangle-generator/) — Triangles in 8 directions with borders or clip-path.
- [CSS Specificity Calculator](https://techmefr.github.io/kodilo/tools/css-specificity-calculator/) — (a, b, c) specificity for a list of selectors, sorted and explained.
- [CSS Selector Tester](https://techmefr.github.io/kodilo/tools/css-selector-tester/) — Paste HTML, type a selector, see every match highlighted.
- [Tailwind CSS Converter](https://techmefr.github.io/kodilo/tools/tailwind-css-converter/) — Common Tailwind utilities to plain CSS and back.

### Markdown (7)

- [Markdown to HTML](https://techmefr.github.io/kodilo/tools/markdown-to-html/) — Convert Markdown to HTML.
- [Markdown Previewer](https://techmefr.github.io/kodilo/tools/markdown-previewer/) — Write Markdown and preview the rendered result live.
- [HTML to Markdown](https://techmefr.github.io/kodilo/tools/html-to-markdown/) — Convert HTML or pasted rich text to clean Markdown.
- [Mermaid Live Editor](https://techmefr.github.io/kodilo/tools/mermaid-editor/) — Write Mermaid diagrams and see them rendered live, then copy or download the SVG. Flowcharts, sequences, classes, Gantt and ER.
- [Markdown Table Generator](https://techmefr.github.io/kodilo/tools/markdown-table-generator/) — Build a Markdown table in an editable grid or import CSV or TSV, with per-column alignment, padded columns and escaped pipes.
- [README Badge Generator](https://techmefr.github.io/kodilo/tools/readme-badge-generator/) — Build shields.io badges for your README, with GitHub and GitLab presets, a live preview and Markdown, HTML or reStructuredText output.
- [Issue & PR Template Generator](https://techmefr.github.io/kodilo/tools/issue-pr-template-generator/) — Create GitHub issue forms and pull request templates, and GitLab issue and merge request templates with quick actions, ready to drop in your repo.

### SEO (5)

- [Meta Tag Generator](https://techmefr.github.io/kodilo/tools/meta-tag-generator/) — Generate HTML meta tags.
- [Open Graph Generator](https://techmefr.github.io/kodilo/tools/open-graph-generator/) — Generate Open Graph tags for link previews.
- [robots.txt Generator](https://techmefr.github.io/kodilo/tools/robots-txt-generator/) — Write robots.txt rules per crawler, block AI bots and test a path.
- [Sitemap Generator](https://techmefr.github.io/kodilo/tools/sitemap-generator/) — Turn a list of pages into a valid sitemap.xml.
- [HTML Meta Audit](https://techmefr.github.io/kodilo/tools/html-meta-audit/) — Audit a page's title, description, social cards, icons, headings, alt text and JSON-LD with a score.

### Text (16)

- [Find and Replace](https://techmefr.github.io/kodilo/tools/find-replace/) — Find and replace text with plain strings or regular expressions, with replace all, $1 groups, match count and live preview.
- [Text Cleaner](https://techmefr.github.io/kodilo/tools/text-cleaner/) — Trim whitespace, drop blank and duplicate lines or words, sort and reverse text, with counters before and after.
- [Regex Tester](https://techmefr.github.io/kodilo/tools/regex-tester/) — Test regular expressions against sample text.
- [Diff Checker](https://techmefr.github.io/kodilo/tools/diff-checker/) — Compare two texts side by side.
- [Case Converter](https://techmefr.github.io/kodilo/tools/case-converter/) — Convert text between case styles (camel, snake, kebab...).
- [Word Counter](https://techmefr.github.io/kodilo/tools/word-counter/) — Count words, characters and lines.
- [Slugify](https://techmefr.github.io/kodilo/tools/slugify/) — Turn text into a URL-friendly slug.
- [Lorem Ipsum Generator](https://techmefr.github.io/kodilo/tools/lorem-ipsum-generator/) — Generate placeholder text.
- [Text to Binary](https://techmefr.github.io/kodilo/tools/text-to-binary/) — Convert text to and from binary.
- [Text to NATO Alphabet](https://techmefr.github.io/kodilo/tools/text-to-nato-alphabet/) — Spell out text using the NATO phonetic alphabet.
- [Text Statistics](https://techmefr.github.io/kodilo/tools/text-statistics/) — Reading time, sentence count and other text metrics.
- [Numeronym Generator](https://techmefr.github.io/kodilo/tools/numeronym-generator/) — Generate numeronyms like i18n or a11y from a word.
- [Unicode Inspector](https://techmefr.github.io/kodilo/tools/unicode-inspector/) — Inspect every character with its code point, bytes and escapes, and find invisible ones.
- [Line Tools](https://techmefr.github.io/kodilo/tools/line-tools/) — Sort, deduplicate, trim, filter, reverse, shuffle or number lines of text, with input and output line counts.
- [ASCII Table Generator](https://techmefr.github.io/kodilo/tools/ascii-table-generator/) — Draw CSV or TSV data as ASCII or Unicode box tables in several styles.
- [ASCII Art Generator](https://techmefr.github.io/kodilo/tools/ascii-art-generator/) — Turn text into ASCII banners with classic FIGlet fonts.

### Encoding & Security (31)

- [Unicode Escape Converter](https://techmefr.github.io/kodilo/tools/unicode-escape/) — Convert text to \uXXXX, \u{...}, U+XXXX, HTML entities or hex, and back. Surrogate pairs are handled.
- [Auth Header Parser](https://techmefr.github.io/kodilo/tools/auth-header-parser/) — Decode an Authorization header: Bearer JWT claims with expiry state, Basic credentials, or Digest fields, all locally.
- [Hash Compare](https://techmefr.github.io/kodilo/tools/hash-compare/) — Compare two hashes with case and whitespace normalised, identify the algorithm by length, and highlight the first differing character, or hash a text or file with SHA-256 to verify it.
- [Base64 Encoder & Decoder](https://techmefr.github.io/kodilo/tools/base64/) — Encode and decode Base64 strings.
- [JWT Decoder](https://techmefr.github.io/kodilo/tools/jwt-decoder/) — Decode and inspect JWT tokens.
- [URL Encoder & Decoder](https://techmefr.github.io/kodilo/tools/url-encoder/) — Encode and decode URL strings.
- [HTML Entities](https://techmefr.github.io/kodilo/tools/html-entities/) — Encode and decode HTML entities.
- [Hash Text](https://techmefr.github.io/kodilo/tools/hash-text/) — Generate MD5, SHA-1, SHA-256 and other hashes.
- [HMAC Generator](https://techmefr.github.io/kodilo/tools/hmac-generator/) — Generate an HMAC signature for a message and key.
- [Bcrypt](https://techmefr.github.io/kodilo/tools/bcrypt/) — Hash and verify passwords with bcrypt.
- [Basic Auth Generator](https://techmefr.github.io/kodilo/tools/basic-auth-generator/) — Generate an HTTP Basic Authentication header.
- [Token Generator](https://techmefr.github.io/kodilo/tools/token-generator/) — Generate random tokens with a custom charset and length.
- [RSA Key Pair Generator](https://techmefr.github.io/kodilo/tools/rsa-key-pair-generator/) — Generate an RSA public/private key pair.
- [Text Encryption](https://techmefr.github.io/kodilo/tools/text-encryption/) — Encrypt and decrypt text with AES and a passphrase.
- [BIP39 Generator](https://techmefr.github.io/kodilo/tools/bip39-generator/) — Generate a BIP39 mnemonic seed phrase.
- [XOR Cipher](https://techmefr.github.io/kodilo/tools/xor-cipher/) — Encrypt or decrypt text/bytes with a repeating XOR key.
- [Checksum Calculator](https://techmefr.github.io/kodilo/tools/checksum-calculator/) — Compute a CRC32 or other checksum for text or a file.
- [String Escaper](https://techmefr.github.io/kodilo/tools/string-escaper/) — Escape or unescape strings for JSON, JS, SQL, shell, regex, CSV and HTML.
- [TOTP / 2FA Generator](https://techmefr.github.io/kodilo/tools/totp-generator/) — Generate and check time-based one-time passwords with a QR code.
- [JWT Generator](https://techmefr.github.io/kodilo/tools/jwt-generator/) — Sign JSON Web Tokens with HS256, RS256 or ES256 and verify them.
- [CSP Generator](https://techmefr.github.io/kodilo/tools/csp-generator/) — Build a Content-Security-Policy with warnings for risky values.
- [Base32, Base58 & Hex Encoder](https://techmefr.github.io/kodilo/tools/base-encoder/) — Encode and decode UTF-8 text as Base32 (RFC 4648), Base58 (Bitcoin alphabet) or hex, and list each character's code point and bytes.
- [CSR Generator](https://techmefr.github.io/kodilo/tools/csr-generator/) — Create a certificate signing request and its private key for RSA or ECDSA, with subject fields and DNS alternative names.
- [RBAC Matrix Builder](https://techmefr.github.io/kodilo/tools/rbac-matrix-builder/) — Build a roles × resources × actions grid with scopes and inheritance, then export JSON, YAML, a Spatie seeder, CASL or SQL.
- [Permission Tester](https://techmefr.github.io/kodilo/tools/permission-tester/) — Check whether a role may perform an action on a record, with the deciding rule and the inheritance chain.
- [Policy Diff](https://techmefr.github.io/kodilo/tools/policy-diff/) — Compare two role matrices: granted, revoked, widened and narrowed permissions per role, with risky escalations flagged.
- [Password Strength Checker](https://techmefr.github.io/kodilo/tools/password-strength-checker/) — Estimate entropy and crack time per attack scenario, spot weak patterns and get advice. Never stored.
- [SAML Decoder](https://techmefr.github.io/kodilo/tools/saml-decoder/) — Decode SAMLRequest and SAMLResponse messages: issuer, NameID, validity, audience, attributes and signature.
- [OAuth & OIDC Helper](https://techmefr.github.io/kodilo/tools/oauth-helper/) — Build an OAuth 2.0 or OIDC authorization URL with PKCE, state and nonce, and decode callbacks and tokens.
- [SSH Key Generator](https://techmefr.github.io/kodilo/tools/ssh-key-generator/) — Generate Ed25519 or RSA SSH key pairs in OpenSSH format with a comment and SHA256 fingerprint.
- [Webhook Signature Verifier](https://techmefr.github.io/kodilo/tools/webhook-signature-verifier/) — Verify GitHub, Stripe, Slack, Shopify and HMAC webhook signatures.

### Generators (11)

- [Random Generator](https://techmefr.github.io/kodilo/tools/random-generator/) — Nano IDs, random numbers and random strings from the browser's secure random generator.
- [UTM Builder](https://techmefr.github.io/kodilo/tools/utm-builder/) — Add UTM campaign parameters to any link while keeping the existing query and fragment, with proper percent-encoding.
- [Regex Generator](https://techmefr.github.io/kodilo/tools/regex-generator/) — Pick a ready-made regex for emails, URLs, IPs, UUIDs, dates and more, or build one step by step, then test it live and copy it as JavaScript, Python or PHP.
- [UUID Generator](https://techmefr.github.io/kodilo/tools/uuid-generator/) — Generate random UUIDs.
- [ULID Generator](https://techmefr.github.io/kodilo/tools/ulid-generator/) — Generate ULIDs (sortable unique identifiers).
- [Password Generator](https://techmefr.github.io/kodilo/tools/password-generator/) — Generate secure random passwords.
- [QR Code Generator](https://techmefr.github.io/kodilo/tools/qr-code-generator/) — Generate QR codes from text or URLs.
- [WiFi QR Code Generator](https://techmefr.github.io/kodilo/tools/wifi-qr-code-generator/) — Generate a QR code that connects to a WiFi network.
- [Crontab Generator](https://techmefr.github.io/kodilo/tools/crontab-generator/) — Build and explain a cron expression.
- [Fake Data Generator](https://techmefr.github.io/kodilo/tools/fake-data-generator/) — Generate realistic fake records as JSON, CSV or SQL INSERT statements, with a seed for reproducible output.
- [License Generator](https://techmefr.github.io/kodilo/tools/license-generator/) — Pick an open source license, enter the year and copyright holder, and get a ready LICENSE file with what it allows, requires and limits.

### Converters (15)

- [CSV Tools](https://techmefr.github.io/kodilo/tools/csv-tools/) — View CSV as a table, change the delimiter, convert to TSV or Markdown, pick columns, filter, sort, remove duplicates and validate.
- [JSON to Table](https://techmefr.github.io/kodilo/tools/json-to-table/) — Render an array of JSON objects as an HTML table with nested keys flattened to dot paths, then copy it as TSV or Markdown.
- [Date/Time Converter](https://techmefr.github.io/kodilo/tools/date-time-converter/) — Convert between timestamps, ISO dates and time zones.
- [Color Converter](https://techmefr.github.io/kodilo/tools/color-converter/) — Convert colors between HEX, RGB, HSL and more.
- [Integer Base Converter](https://techmefr.github.io/kodilo/tools/integer-base-converter/) — Convert numbers between binary, octal, decimal and hex.
- [Roman Numeral Converter](https://techmefr.github.io/kodilo/tools/roman-numeral-converter/) — Convert numbers to and from Roman numerals.
- [Temperature Converter](https://techmefr.github.io/kodilo/tools/temperature-converter/) — Convert between Celsius, Fahrenheit and Kelvin.
- [TOML Formatter & Converter](https://techmefr.github.io/kodilo/tools/toml-formatter/) — Validate and format TOML, convert it to and from JSON.
- [CSV to JSON](https://techmefr.github.io/kodilo/tools/csv-to-json/) — Turn CSV into JSON with automatic delimiter detection, header rows and typed numbers, booleans and nulls.
- [Time Zone Converter](https://techmefr.github.io/kodilo/tools/timezone-converter/) — Convert a date and time from one time zone to many others, with UTC offsets, day changes and daylight saving handled automatically.
- [XML ⇄ JSON Converter](https://techmefr.github.io/kodilo/tools/xml-json-converter/) — Convert XML to JSON and JSON back to XML, with attributes and repeated elements preserved.
- [SQL to TypeScript & Prisma](https://techmefr.github.io/kodilo/tools/sql-to-typescript/) — Turn CREATE TABLE statements into TypeScript interfaces and Prisma models.
- [CSV Cleaner](https://techmefr.github.io/kodilo/tools/csv-cleaner/) — Trim cells, drop duplicate and empty rows, remove empty columns and sort CSV.
- [SQL ↔ CSV Converter](https://techmefr.github.io/kodilo/tools/sql-csv-converter/) — Turn CSV into INSERT statements for four SQL dialects, or INSERT VALUES back into CSV.
- [Protobuf & MessagePack Decoder](https://techmefr.github.io/kodilo/tools/protobuf-msgpack-decoder/) — Decode hex or base64 as MessagePack or raw protobuf, optionally with a .proto schema, and encode JSON to MessagePack.

### Network (16)

- [Domain Age & WHOIS](https://techmefr.github.io/kodilo/tools/domain-whois-lookup/) — Look up a domain's registrar, creation and expiry dates, age, status flags, nameservers and DNSSEC from RDAP. It uses a network call to rdap.org when you press the button.
- [DNS & Email Records Checker](https://techmefr.github.io/kodilo/tools/dns-records-checker/) — Read a domain's A, AAAA, CNAME, MX, NS, TXT, SOA and CAA records and check its SPF, DKIM and DMARC email setup. It uses a network call to Cloudflare DNS over HTTPS when you press the button.
- [Domain Rank Checker](https://techmefr.github.io/kodilo/tools/domain-rank-checker/) — Find where a domain sits in the Tranco top 1 million popularity ranking, with its recent rank history. It uses a network call to tranco-list.eu when you press the button.
- [URL Query Tool](https://techmefr.github.io/kodilo/tools/url-query-tool/) — Turn a URL or query string into an editable key and value table with repeated keys and arrays, and rebuild it with correct encoding.
- [IPv4 Subnet Calculator](https://techmefr.github.io/kodilo/tools/ipv4-subnet-calculator/) — Calculate subnet ranges, masks and host counts.
- [IPv4 Range Expander](https://techmefr.github.io/kodilo/tools/ipv4-range-expander/) — Expand an IPv4 range or CIDR into individual addresses.
- [IPv6 ULA Generator](https://techmefr.github.io/kodilo/tools/ipv6-ula-generator/) — Generate a unique local IPv6 address prefix.
- [MAC Address Generator](https://techmefr.github.io/kodilo/tools/mac-address-generator/) — Generate random MAC addresses.
- [MAC Address Lookup](https://techmefr.github.io/kodilo/tools/mac-address-lookup/) — Look up the vendor for a MAC address.
- [User Agent Parser](https://techmefr.github.io/kodilo/tools/user-agent-parser/) — Parse a User-Agent string into browser, engine and OS.
- [HTTP Status Codes](https://techmefr.github.io/kodilo/tools/http-status-codes/) — Look up the meaning of an HTTP status code.
- [Phone Parser & Formatter](https://techmefr.github.io/kodilo/tools/phone-parser/) — Parse and format international phone numbers.
- [URL Parser](https://techmefr.github.io/kodilo/tools/url-parser/) — Split a URL into its parts and edit query parameters.
- [HTTP Headers & Cookie Parser](https://techmefr.github.io/kodilo/tools/http-headers-parser/) — Paste raw request or response headers to see each one explained, with Cache-Control, CSP and Set-Cookie decoded and common mistakes flagged.
- [CIDR Aggregator & Splitter](https://techmefr.github.io/kodilo/tools/cidr-aggregator/) — Merge IPv4 addresses, ranges and CIDRs into the smallest CIDR list, subtract exclusions, or split a network into equal subnets.
- [HAR Viewer](https://techmefr.github.io/kodilo/tools/har-viewer/) — Open a .har capture to see a waterfall, sortable requests, headers, cookies and bodies, and export a sanitized copy.

### Validators (3)

- [Email Validator](https://techmefr.github.io/kodilo/tools/email-validator/) — Validate email address syntax.
- [Credit Card Validator](https://techmefr.github.io/kodilo/tools/credit-card-validator/) — Validate a credit card number with the Luhn check.
- [IBAN Validator & Parser](https://techmefr.github.io/kodilo/tools/iban-validator/) — Validate an IBAN and break it down by country/bank/account.

### Images (11)

- [Image Resizer](https://techmefr.github.io/kodilo/tools/image-resizer/) — Resize images entirely in the browser.
- [Image Compressor](https://techmefr.github.io/kodilo/tools/image-compressor/) — Compress images without uploading them anywhere.
- [PNG to JPG Converter](https://techmefr.github.io/kodilo/tools/png-to-jpg/) — Convert PNG images to JPG.
- [Image to Base64](https://techmefr.github.io/kodilo/tools/image-to-base64/) — Convert an image to a Base64 data URI.
- [SVG Optimizer](https://techmefr.github.io/kodilo/tools/svg-optimizer/) — Shrink SVG files with SVGO and compare the result.
- [WebP & AVIF Converter](https://techmefr.github.io/kodilo/tools/webp-avif-converter/) — Convert images to WebP or AVIF, or back to JPG and PNG.
- [EXIF Viewer & Remover](https://techmefr.github.io/kodilo/tools/exif-viewer/) — See photo metadata such as camera and GPS, and download a clean copy.
- [QR Code Reader](https://techmefr.github.io/kodilo/tools/qr-code-reader/) — Read a QR code from an image, a pasted screenshot or the camera.
- [Code Screenshot](https://techmefr.github.io/kodilo/tools/code-screenshot/) — Turn a code snippet into a clean image with syntax highlighting, window chrome and a gradient background, exported as a 2x PNG.
- [Placeholder Image Generator](https://techmefr.github.io/kodilo/tools/placeholder-image-generator/) — Make placeholder images of any size with your colors and label, as PNG, JPG, WebP or SVG, plus a data URI and an SVG snippet.
- [srcset & sizes Generator](https://techmefr.github.io/kodilo/tools/srcset-generator/) — Responsive img srcset and sizes or picture with AVIF and WebP, and which file the browser picks.

### PDF (5)

- [PDF Merge](https://techmefr.github.io/kodilo/tools/pdf-merge/) — Combine multiple PDFs into one.
- [PDF Split](https://techmefr.github.io/kodilo/tools/pdf-split/) — Extract pages from a PDF.
- [PDF Compress](https://techmefr.github.io/kodilo/tools/pdf-compress/) — Reduce PDF file size.
- [PDF to JPG](https://techmefr.github.io/kodilo/tools/pdf-to-jpg/) — Convert PDF pages to JPG images.
- [JPG to PDF](https://techmefr.github.io/kodilo/tools/jpg-to-pdf/) — Convert JPG images to a PDF.

### Dev Utilities (28)

- [Text Compressor](https://techmefr.github.io/kodilo/tools/text-compressor/) — Compress or decompress text with gzip, deflate or deflate-raw, and see the size saved. Output as Base64 or hex.
- [SQL Prettify](https://techmefr.github.io/kodilo/tools/sql-prettify/) — Format SQL queries.
- [Math Evaluator](https://techmefr.github.io/kodilo/tools/math-evaluator/) — Evaluate a math expression on the fly.
- [Docker Run to Compose Converter](https://techmefr.github.io/kodilo/tools/docker-run-to-compose/) — Convert a docker run command to a docker-compose.yml.
- [MIME Types](https://techmefr.github.io/kodilo/tools/mime-types/) — Look up the MIME type for a file extension.
- [Chmod Calculator](https://techmefr.github.io/kodilo/tools/chmod-calculator/) — Compute and explain Unix file permission values.
- [Regex Cheatsheet](https://techmefr.github.io/kodilo/tools/regex-cheatsheet/) — Quick reference for common regular expression syntax.
- [REST API Tester](https://techmefr.github.io/kodilo/tools/rest-api-tester/) — Send a request and inspect the response, no app install needed.
- [Docker Cheatsheet](https://techmefr.github.io/kodilo/tools/docker-cheatsheet/) — Quick reference for common Docker commands.
- [Git Cheatsheet](https://techmefr.github.io/kodilo/tools/git-cheatsheet/) — Quick reference for common Git commands.
- [NPM Cheatsheet](https://techmefr.github.io/kodilo/tools/npm-cheatsheet/) — Quick reference for common npm/pnpm/yarn commands.
- [GraphQL Formatter](https://techmefr.github.io/kodilo/tools/graphql-formatter/) — Format or minify GraphQL queries and schemas.
- [Keyboard Event Info](https://techmefr.github.io/kodilo/tools/keycode-info/) — Press a key to see event.key, event.code, keyCode and modifiers.
- [JavaScript Formatter & Minifier](https://techmefr.github.io/kodilo/tools/javascript-formatter/) — Beautify JavaScript or TypeScript with Prettier, or minify it with Terser and see how many bytes you save.
- [CODEOWNERS Generator](https://techmefr.github.io/kodilo/tools/codeowners-generator/) — Map paths to owners for GitHub or GitLab, with sections and approvals, owner validation and shadowed pattern warnings.
- [Conventional Commit Builder](https://techmefr.github.io/kodilo/tools/conventional-commit-builder/) — Write a Conventional Commits message with live checks and a ready git commit command, or paste one to validate it and see the semver bump.
- [Git Undo Guide](https://techmefr.github.io/kodilo/tools/git-undo-guide/) — Pick what went wrong and get the exact Git commands to fix it, with a warning on the ones that rewrite history.
- [Regex Explainer](https://techmefr.github.io/kodilo/tools/regex-explainer/) — Break a regular expression into tokens and read what each one does in plain English.
- [Glob Tester](https://techmefr.github.io/kodilo/tools/glob-tester/) — Test glob patterns against a list of paths and see which ones match, live.
- [PHP Formatter](https://techmefr.github.io/kodilo/tools/php-formatter/) — Beautify PHP with Prettier and its PHP plugin, PER brace style and quote options.
- [Python Formatter](https://techmefr.github.io/kodilo/tools/python-formatter/) — Normalize Python indentation, PEP 8 spacing, quotes and blank lines.
- [YAML Formatter](https://techmefr.github.io/kodilo/tools/yaml-formatter/) — Reformat YAML with consistent indentation and quotes, optionally sorting keys.
- [Git Log Graph Explainer](https://techmefr.github.io/kodilo/tools/git-log-graph-explainer/) — Paste git log --graph output and get a clean commit graph with branches, merges and tags explained.
- [Git Rebase vs Merge Visualizer](https://techmefr.github.io/kodilo/tools/git-rebase-visualizer/) — Before and after diagrams of merge, rebase, squash and cherry-pick on the same history, with the commands.
- [.gitattributes Generator](https://techmefr.github.io/kodilo/tools/gitattributes-generator/) — Build a .gitattributes file with line endings, binary files, Git LFS, linguist overrides and diff drivers.
- [SQL EXPLAIN Explainer](https://techmefr.github.io/kodilo/tools/sql-explain-explainer/) — Read Postgres and MySQL EXPLAIN plans as a tree with cost bars and plain-English advice.
- [SQL to ER Diagram](https://techmefr.github.io/kodilo/tools/sql-er-diagram/) — Draw an ER diagram from CREATE TABLE statements, export Mermaid or SVG.
- [OpenAPI Viewer & Validator](https://techmefr.github.io/kodilo/tools/openapi-viewer/) — Validate an OpenAPI 3.x or Swagger 2.0 spec and browse its endpoints by tag.

### DevOps & Sysadmin (49)

- [Uptime / SLA Calculator](https://techmefr.github.io/kodilo/tools/uptime-sla-calculator/) — Turn 99.9% into allowed downtime per day, month and year, and back.
- [Byte Size Converter](https://techmefr.github.io/kodilo/tools/byte-size-converter/) — B, KB, KiB, MB, MiB, GB, GiB, TB, TiB: decimal and binary units side by side.
- [Transfer Time Calculator](https://techmefr.github.io/kodilo/tools/transfer-time-calculator/) — How long a file takes to move over a given bandwidth, and the bandwidth a deadline needs.
- [Kubernetes Resource Units](https://techmefr.github.io/kodilo/tools/kubernetes-resource-units/) — CPU millicores and memory quantities (Mi, Gi, M, G) converted and explained.
- [Kubernetes Manifest Generator](https://techmefr.github.io/kodilo/tools/kubernetes-manifest-generator/) — Deployment, Service and Ingress YAML from a short form.
- [.env Tool](https://techmefr.github.io/kodilo/tools/env-file-tool/) — Validate, diff and convert .env files to JSON, docker -e flags or a Kubernetes Secret.
- [YAML Validator & Formatter](https://techmefr.github.io/kodilo/tools/yaml-validator/) — Validate YAML with line-precise errors, format it, convert it to JSON.
- [Nginx Config Generator](https://techmefr.github.io/kodilo/tools/nginx-config-generator/) — Reverse proxy, static site, SPA fallback, HTTPS redirect and gzip in a few clicks.
- [systemd Unit Generator](https://techmefr.github.io/kodilo/tools/systemd-unit-generator/) — Service and timer units with restart policy, user, environment and hardening options.
- [SSH Config Generator](https://techmefr.github.io/kodilo/tools/ssh-config-generator/) — Host blocks for ~/.ssh/config with jump hosts, identity files and port forwarding.
- [htpasswd Generator](https://techmefr.github.io/kodilo/tools/htpasswd-generator/) — bcrypt or SHA entries for Nginx and Apache basic auth.
- [DNS Record Builder](https://techmefr.github.io/kodilo/tools/dns-record-builder/) — SPF, DMARC, CAA and MX records built and explained, ready to paste.
- [Security Headers Builder](https://techmefr.github.io/kodilo/tools/security-headers-builder/) — Content-Security-Policy, HSTS, Permissions-Policy and friends, for Nginx, Apache or a meta tag.
- [X.509 Certificate Decoder](https://techmefr.github.io/kodilo/tools/x509-certificate-decoder/) — Paste a PEM certificate: subject, issuer, SANs, validity, fingerprints.
- [SemVer Calculator](https://techmefr.github.io/kodilo/tools/semver-calculator/) — Compare versions and test ranges like ^1.2.0, ~2.3 or >=1 <2.
- [.gitignore Generator](https://techmefr.github.io/kodilo/tools/gitignore-generator/) — Combine templates for languages, frameworks, editors and operating systems.
- [JSON Log Viewer](https://techmefr.github.io/kodilo/tools/json-log-viewer/) — Paste structured logs, filter by level and field, read them as a table.
- [curl Converter](https://techmefr.github.io/kodilo/tools/curl-converter/) — Turn a curl command into fetch, axios, Python requests or HTTPie.
- [Well-Known Ports](https://techmefr.github.io/kodilo/tools/well-known-ports/) — Searchable reference of common TCP and UDP ports and the services behind them.
- [Linux Signals & Exit Codes](https://techmefr.github.io/kodilo/tools/linux-signals-exit-codes/) — What SIGTERM, SIGKILL or exit code 137 actually mean.
- [Redirect Generator](https://techmefr.github.io/kodilo/tools/redirect-generator/) — Write redirects once and get Nginx, Apache, Netlify, Vercel and Caddy rules.
- [GitHub Actions Workflow Generator](https://techmefr.github.io/kodilo/tools/github-actions-generator/) — Generate a CI workflow for Node, Python, Go, Docker or GitHub Pages with a version matrix, caching, least-privilege permissions and concurrency control.
- [Dockerfile Generator & Linter](https://techmefr.github.io/kodilo/tools/dockerfile-generator/) — Generate a multi-stage Dockerfile with a non-root user, health check and .dockerignore, or lint an existing Dockerfile line by line.
- [Docker Compose Validator](https://techmefr.github.io/kodilo/tools/docker-compose-validator/) — Validate a compose file for YAML errors and semantic mistakes like bad ports, unknown services, undefined networks and volumes.
- [Kubernetes Secret Encoder](https://techmefr.github.io/kodilo/tools/kubernetes-secret-encoder/) — Turn key/value pairs or a .env file into a Secret manifest with UTF-8 safe base64, or decode an existing Secret.
- [Caddyfile Generator](https://techmefr.github.io/kodilo/tools/caddyfile-generator/) — Build a Caddyfile with a reverse proxy or static site, www redirect, basic auth, security headers, compression and logging.
- [Firewall Rule Generator](https://techmefr.github.io/kodilo/tools/firewall-rule-generator/) — Describe your firewall rules once and get them as ufw commands, an iptables-save file or a complete nftables ruleset.
- [Logrotate Config Generator](https://techmefr.github.io/kodilo/tools/logrotate-generator/) — Build an /etc/logrotate.d file with schedule, compression, permissions and a reload script, then dry-run it with logrotate -d.
- [fstab Entry Generator](https://techmefr.github.io/kodilo/tools/fstab-generator/) — Build a correct /etc/fstab line for disks, network shares, tmpfs and swap, with every field explained and common mistakes flagged.
- [rsync Command Builder](https://techmefr.github.io/kodilo/tools/rsync-command-builder/) — Build a safe rsync command for local or SSH copies, with excludes, bandwidth limits and a live explanation of the trailing slash rule.
- [find Command Builder](https://techmefr.github.io/kodilo/tools/find-command-builder/) — Compose a find command from name, type, size, age, owner and permission filters, prune folders and pick an action.
- [tar Command Builder](https://techmefr.github.io/kodilo/tools/tar-command-builder/) — Create, extract or list tar archives with gzip, bzip2, xz or zstd, and get the matching opposite command.
- [GitLab CI Generator](https://techmefr.github.io/kodilo/tools/gitlab-ci-generator/) — Generate a modern .gitlab-ci.yml with stages, cache keyed on the lockfile, artifacts, rules, needs and a manual deploy job.
- [Docker Command Explainer](https://techmefr.github.io/kodilo/tools/docker-command-explainer/) — Paste a docker command to see every flag explained in plain English, risky options flagged, and a host-to-container diagram of ports, mounts, network and env.
- [Docker Compose Visualizer](https://techmefr.github.io/kodilo/tools/docker-compose-visualizer/) — Paste a compose file to see its services, dependencies, networks, volumes and published ports as a diagram, with a plain-English summary of each service.
- [Dockerfile Layer Visualizer](https://techmefr.github.io/kodilo/tools/dockerfile-layer-visualizer/) — Paste a Dockerfile to see its stages and layers, how stages copy from each other, and which layers a file change rebuilds.
- [Docker Container Lifecycle](https://techmefr.github.io/kodilo/tools/docker-container-lifecycle/) — Explore the states a container goes through, the command behind every transition, the signals sent and what exit codes mean, then drive a demo container yourself.
- [Cron Expression Tester](https://techmefr.github.io/kodilo/tools/cron-tester/) — Describe a cron expression in plain English and list its next 10 run times in your timezone.
- [Cron from Plain English](https://techmefr.github.io/kodilo/tools/cron-from-english/) — Type a schedule in plain English and get the cron expression, broken down field by field.
- [Terraform Plan Visualizer](https://techmefr.github.io/kodilo/tools/terraform-plan-visualizer/) — See what a terraform plan will create, update, replace and destroy, grouped by resource with risky changes flagged
- [Helm Values Converter](https://techmefr.github.io/kodilo/tools/helm-values-converter/) — Convert a values.yaml into helm --set flags and back, with dots, commas, lists and strings escaped
- [Nginx Location Tester](https://techmefr.github.io/kodilo/tools/nginx-location-tester/) — Find which nginx location block matches a request URI and why, following the real matching order
- [SSH Key Fingerprint](https://techmefr.github.io/kodilo/tools/ssh-key-fingerprint/) — Get the type, size, SHA256 and MD5 fingerprints and comment of an OpenSSH public key
- [IAM Policy Visualizer](https://techmefr.github.io/kodilo/tools/iam-policy-visualizer/) — Read an AWS IAM or S3 bucket policy as allow and deny cards, with wildcard and public access risks flagged
- [PromQL Explainer](https://techmefr.github.io/kodilo/tools/promql-explainer/) — Break a PromQL query down step by step: selectors, ranges, functions, aggregations and vector matching
- [iptables Explainer](https://techmefr.github.io/kodilo/tools/iptables-explainer/) — Read iptables -L -n -v or iptables-save rules in plain English, chain by chain, with packet flow
- [ps and top Explainer](https://techmefr.github.io/kodilo/tools/ps-top-explainer/) — Explain ps aux and top output: columns, process states and a sortable table of the heaviest processes
- [Access Log Analyzer](https://techmefr.github.io/kodilo/tools/access-log-analyzer/) — Analyze nginx and Apache access logs: status codes, top IPs and URLs, traffic chart, errors and bots.
- [Cron to systemd Timer](https://techmefr.github.io/kodilo/tools/cron-to-systemd-timer/) — Turn a cron expression into systemd .timer and .service units, preview next runs, and convert OnCalendar back to cron.

### Calculators (6)

- [Date Difference Calculator](https://techmefr.github.io/kodilo/tools/date-difference/) — Count the time between two dates in years, months and days plus totals and business days, or add and subtract an interval, with time zones and DST handled.
- [Developer Calculator](https://techmefr.github.io/kodilo/tools/developer-calculator/) — A calculator with hex, octal and binary modes.
- [Currency Converter](https://techmefr.github.io/kodilo/tools/currency-converter/) — Convert between currencies.
- [Unit Converter](https://techmefr.github.io/kodilo/tools/unit-converter/) — Convert length, weight, speed and other units.
- [Aspect Ratio Calculator](https://techmefr.github.io/kodilo/tools/aspect-ratio-calculator/) — Find an aspect ratio or the missing width or height.
- [RAID Calculator](https://techmefr.github.io/kodilo/tools/raid-calculator/) — See usable capacity, overhead, fault tolerance and relative speed for RAID 0, 1, 5, 6, 10, 50 and 60, compared side by side.

### Productivity (1)

- [Pomodoro Timer](https://techmefr.github.io/kodilo/tools/pomodoro-timer/) — A simple focus timer with work/break intervals.

### Design (16)

- [WCAG Contrast Checker](https://techmefr.github.io/kodilo/tools/wcag-contrast-checker/) — Check text and background contrast against WCAG AA and AAA.
- [px, rem & em Converter](https://techmefr.github.io/kodilo/tools/px-rem-converter/) — Convert px, rem, em, pt and percent, or a whole CSS snippet to rem.
- [Cubic Bezier Editor](https://techmefr.github.io/kodilo/tools/cubic-bezier-editor/) — Shape a CSS easing curve with draggable handles and preview it.
- [Image Color Palette](https://techmefr.github.io/kodilo/tools/image-color-palette/) — Extract the dominant colors of an image as HEX, RGB or HSL.
- [Favicon Generator](https://techmefr.github.io/kodilo/tools/favicon-generator/) — Create favicon.ico, PNG sizes, Apple icon and a web manifest from a letter or an image.
- [Color Shades Generator](https://techmefr.github.io/kodilo/tools/color-shades-generator/) — Generate a Tailwind-style 50 to 950 shade scale from one color in OKLCH, with WCAG contrast for each shade and export as Tailwind config, CSS variables or a list.
- [Color Blindness Simulator](https://techmefr.github.io/kodilo/tools/color-blindness-simulator/) — Render your HTML or an image as people with protanopia, deuteranopia, tritanopia or achromatopsia see it.
- [SVG Wave & Blob Generator](https://techmefr.github.io/kodilo/tools/svg-shape-generator/) — Generate SVG waves and blobs with sliders and a seed, then copy the SVG or a CSS background.
- [Type Scale Generator](https://techmefr.github.io/kodilo/tools/type-scale-generator/) — Modular type scale from a base size and ratio, exported as CSS, Tailwind or JSON.
- [Font Pairing Preview](https://techmefr.github.io/kodilo/tools/font-pairing-preview/) — Curated Google Fonts heading and body pairs on a realistic article.
- [Color Harmony Generator](https://techmefr.github.io/kodilo/tools/color-harmony-generator/) — Complementary, analogous, triadic, tetradic and split palettes in OKLCH.
- [OKLCH Color Picker](https://techmefr.github.io/kodilo/tools/oklch-color-picker/) — Pick colors in OKLCH, check sRGB and P3 gamuts, convert to hex, rgb, hsl and oklab.
- [Design Tokens Generator](https://techmefr.github.io/kodilo/tools/design-tokens-generator/) — Colors, spacing, radii, shadows and type exported as CSS, Tailwind, DTCG JSON or SCSS.
- [Glassmorphism Generator](https://techmefr.github.io/kodilo/tools/glassmorphism-generator/) — Frosted glass cards with backdrop blur, tint and border.
- [Neumorphism Generator](https://techmefr.github.io/kodilo/tools/neumorphism-generator/) — Soft UI shapes with paired light and dark shadows.
- [SVG Path Editor](https://techmefr.github.io/kodilo/tools/svg-path-editor/) — Edit path data visually, convert absolute and relative, round and minify.

### AI & LLM (12)

- [Token Counter](https://techmefr.github.io/kodilo/tools/token-counter/) — Count the tokens of a prompt with the o200k_base encoding of recent OpenAI models and see where each token starts and ends.
- [LLM Cost Simulator](https://techmefr.github.io/kodilo/tools/llm-cost-simulator/) — Compare what one workload costs on 20 models, with reasoning effort, cached input and batch pricing, per request and per month.
- [Context Window Checker](https://techmefr.github.io/kodilo/tools/context-window-checker/) — Paste a prompt or type a token count and see how much of each model's context window it fills once the reply is reserved.
- [Prompt Cache Calculator](https://techmefr.github.io/kodilo/tools/prompt-cache-calculator/) — Work out what prompt caching saves for a repeated prefix: cost with and without the cache, and how many reads pay back one write.
- [Prompt Template Tester](https://techmefr.github.io/kodilo/tools/prompt-template-tester/) — Write a prompt with {{variables}}, fill them in and read the final prompt with its token count and the variables you forgot.
- [Chat Messages Converter](https://techmefr.github.io/kodilo/tools/chat-messages-converter/) — Convert a chat request body between the OpenAI, Anthropic and Gemini message formats, with the system prompt moved to the right place.
- [Tool Schema Converter](https://techmefr.github.io/kodilo/tools/tool-schema-converter/) — Convert function-calling tool definitions between OpenAI, Anthropic, Gemini and MCP, and catch the mistakes that make a model misuse a tool.
- [LLM Stream Parser](https://techmefr.github.io/kodilo/tools/sse-stream-parser/) — Paste a raw streaming response from OpenAI, Anthropic or Gemini and read the assembled text, the reasoning, the stop reason and the token usage.
- [JSONL Dataset Validator](https://techmefr.github.io/kodilo/tools/jsonl-dataset-validator/) — Check a JSONL file line by line before a fine-tuning or batch job: valid JSON, message roles, duplicate ids and a token count.
- [Text Chunker](https://techmefr.github.io/kodilo/tools/text-chunker/) — Split a document into overlapping chunks for retrieval or embeddings, sized in tokens, words or characters, and copy them as JSON.
- [Embedding Similarity](https://techmefr.github.io/kodilo/tools/embedding-similarity/) — Paste two embedding vectors and get cosine similarity, dot product, Euclidean and Manhattan distance, with the norm of each vector.
- [llms.txt & AGENTS.md Generator](https://techmefr.github.io/kodilo/tools/llms-txt-generator/) — Fill a short form and get an llms.txt that points language models to your docs, or an AGENTS.md that tells coding agents how to work in a repository.

Inspired partly by [it-tools](https://github.com/CorentinTh/it-tools), [devbench.site](https://devbench.site/),
[OpenFormatter](https://openformatter.com/tools) and [CyberChef](https://github.com/gchq/CyberChef).

## Stack

- [Astro](https://astro.build) (static output) with client-side navigation
- TypeScript, hand-written CSS with theme tokens, [Hugeicons](https://hugeicons.com) icons, Bricolage Grotesque, Hanken Grotesk, Red Hat Mono and Newsreader
- [Playwright](https://playwright.dev) for functional, responsive and axe accessibility tests
- Deployed to GitHub Pages via GitHub Actions on every push to `main`

## Project layout

| Path                    | What lives there                                             |
| :---------------------- | :----------------------------------------------------------- |
| `src/data/tools.ts`     | The catalogue: categories, tools, icons, descriptions        |
| `src/pages/tools/`      | One Astro page per tool                                      |
| `src/pages/index.astro` | The landing page and the toolbox                             |
| `src/components/`       | Header, tool shell, grid, feedback, PWA, landing sections    |
| `src/scripts/`          | Shared helpers (`ui.ts`, `icons.ts`, search, share, landing) |
| `src/styles/`           | `global.css` theme and building blocks, `landing.css`        |
| `scripts/`              | Build helpers: README, icons, brand, bundle budget           |
| `tests/`                | Playwright specs, including accessibility                    |

## Offline & sharing

- kodilo is an installable PWA. The production build ships a service worker that precaches the app shell and the tool catalogue, then keeps every tool page you open available offline. A new deploy shows an "Update available" prompt.
- Every tool has a **Share link** button. It packs the current inputs into the URL hash (compressed, never sent to a server) so the link reopens the tool in the same state. Secrets such as keys, passwords and tokens are left out, and links over 8 KB show a warning.

## Privacy

- No cookies, no accounts and no personal data. kodilo has no backend: tools process your input in your browser.
- When the site is built with the `PUBLIC_UMAMI_WEBSITE_ID` environment variable (set in CI from the `UMAMI_WEBSITE_ID` repository variable), anonymous usage statistics are collected with [Umami Cloud](https://umami.is/): page views and a few named interactions (copy, share, pin, search selection, shortcut used, tool feedback), never what you type. `PUBLIC_UMAMI_DOMAINS` limits tracking to the production hosts (default `techmefr.github.io,kodilo.app`). When `PUBLIC_GOATCOUNTER_CODE` is set (from the `GOATCOUNTER_CODE` repository variable), page views are also counted with [GoatCounter](https://www.goatcounter.com/). Do Not Track and Global Privacy Control are respected: neither script is loaded at all.
- Feedback goes through GitHub issues: the widget at the bottom of each tool and the Feedback link in the sidebar open prefilled issue forms.

## Developing

```sh
npm install
npm run dev
```

| Command                | Action                                                               |
| :--------------------- | :------------------------------------------------------------------- |
| `npm install`          | Install dependencies                                                 |
| `npm run dev`          | Start local dev server at `localhost:4321`                           |
| `npm run build`        | Build the production site to `./dist/`                               |
| `npm run preview`      | Preview the build locally before deploying                           |
| `npm run test:changed` | Run Playwright only on specs and tools changed against `origin/main` |
| `npm test`             | Playwright on desktop, mobile and dark mode                          |
| `npm run test:a11y`    | axe audit for WCAG 2.1 AA in light and dark mode                     |
| `npm run check`        | Astro and TypeScript type check                                      |
| `npm run lint`         | ESLint                                                               |
| `npm run format`       | Prettier                                                             |
| `npm run budget`       | Fail when a bundle grows past its size limit                         |
| `npm run readme`       | Regenerate the tool list below from the catalogue                    |

The site runs at `localhost:4321/kodilo/`. Node version is pinned via `.nvmrc` (`lts/*`).

The tool list in this file is generated: edit `src/data/tools.ts`, then run `npm run readme`.

### Keyboard shortcuts

- `/` or `⌘K` / `Ctrl K`: search tools (fuzzy, with synonyms such as `b64`, `k8s` or `tls`)
- `g h`: home, `g f`: pinned tools
- `f`: pin or unpin the current tool (pinned and recent tools show on the home page and in empty search)
- `⌘Enter` / `Ctrl Enter`: run the tool's main action, `⌘⇧C` / `Ctrl Shift C`: copy the first output
- `?`: show every shortcut, `Esc`: close a menu or dialog

Single-key shortcuts are off while typing in a field. The tool catalogue is served once as `tools.json` and the menus render from it.

## Adding a tool

1. Add the tool's metadata to `src/data/tools.ts` (under an existing or new category).
2. Create `src/pages/tools/<slug>.astro` wrapped in `src/components/ToolShell.astro`,
   reuse the shared `.panel`/`.seg`/`.btn` classes and the helpers in `src/scripts/ui.ts`
   (`onPage` so the tool re-initialises after client-side navigation), and set `built: true`.
3. Keep it client-side and dependency-free where practical — a small, well-maintained
   library (e.g. for PDF or image manipulation) is fine when a tool genuinely needs one.
   No sign-up, no server, no tracking either way.

## Contributing

Issues and pull requests are welcome. Ideas for new tools go through the [Suggest a tool](https://github.com/techmefr/kodilo/issues/new?template=tool-suggestion.yml) issue form, also linked from the site sidebar, search and 404 page. Read [CONTRIBUTING.md](CONTRIBUTING.md) first, and report security problems as described in [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE)
