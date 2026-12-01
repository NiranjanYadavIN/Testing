import fs from "fs";
import path from "path";
import { TOOLS } from "../src/registry";
import { SeoData } from "../src/types";
import { CALCULATORS_SEO } from "../src/data/seo/calculators";
import { DEVELOPER_SEO } from "../src/data/seo/developer";
import { TEXT_SEO } from "../src/data/seo/text";
import { COMBINED_SEO_DATA } from "../src/data/seo";

// Preserve existing rich custom entries that were already hand-crafted
const PRESERVED_CUSTOM_SEO: Record<string, SeoData> = {
  "1031-exchange-calculator": CALCULATORS_SEO["1031-exchange-calculator"],
  "github-zip-uploader": DEVELOPER_SEO["github-zip-uploader"],
  "text-to-file": TEXT_SEO["text-to-file"],
};

interface ToolDomainSpec {
  seoTitle: string;
  h1Heading?: string;
  metaDescription?: string;
  shortIntro?: string;
  features?: string[];
  benefits?: string[];
  useCases?: string[];
  seoContentMarkdown?: string;
  formulaOrSpec: string;
  technicalSummary: string;
  keyParameters: string[];
  workflowSteps: string[];
  practicalUseCases: string[];
  specificFaqs: Array<{ question: string; answer: string }>;
}

function hasRepeatedBoilerplate(seo: SeoData): boolean {
  const content = `${seo.seoContentMarkdown || ""} ${(seo.features || []).join(" ")}`;
  return /High-Precision Bidirectional Conversion|Standards-Compliant Developer Engine|Search Engine Standards Compliant|Fast & Accurate Format Transformation|Technical SEO Optimization with|Developer Workflow & Architecture|100% Local Browser Execution|Interactive Visual Studio|Instant Marketing Asset Creation|Streamline Social & Marketing Workflows|Real-Time String Processing|Instant Browser Text Manipulation|Zero-Upload Local PDF Engine|Local Browser PDF Processing|High-Speed Client-Side Image Processing|HTML5 Canvas Pixel Processing|Precision Mathematical Engine|Accurate Formula & Instant Calculation|Core operation:|Tool purpose:|Task-specific purpose:|Output review:|Publishing check:|Focused workflow:|Review before reuse:/.test(content);
}

const TOOL_SPECS: Record<string, ToolDomainSpec> = {
  // ======================== DEVELOPER TOOLS ========================
  "jwt-decoder": {
    seoTitle: "JWT Decoder Online - Decode JSON Web Token Header & Payload | RevaTools Kit",
    h1Heading: "JWT Decoder & Inspector",
    formulaOrSpec: "JSON Web Token Compact Serialization and Base64URL Encoding (RFC 7519 / RFC 7515)",
    technicalSummary: "Splits a compact JWT into its header, payload, and signature segments, then decodes the Base64URL-encoded header and claims payload for inspection. Decoding does not verify the signature, prove who issued the token, or decrypt encrypted JWE content.",
    keyParameters: [
      "Three-Part Token Inspection: Separates the header, payload, and signature segments of a compact signed JWT.",
      "Base64URL Payload Decoding: Reads registered claims such as iss, sub, aud, exp, nbf, iat, and jti when they are present.",
      "Header Algorithm Details: Displays the alg and typ header values and any additional header parameters contained in the token.",
      "Local Browser Processing: Decodes the token in the browser; do not paste live production credentials into shared or untrusted devices."
    ],
    workflowSteps: [
      "Paste the complete compact JWT into the token input field, including its dot-separated segments.",
      "Run the decode or inspect action provided by the tool.",
      "Review the decoded header and payload, and check claim values such as issuer, audience, and expiration.",
      "Copy the decoded information if needed, then remove the token from the page and treat it as sensitive data."
    ],
    practicalUseCases: [
      "Inspecting the header and claims of a development or test access token while debugging an authentication flow.",
      "Checking whether exp, nbf, iss, and aud claims contain the values expected by an API integration.",
      "Understanding the structure of a JWT before implementing server-side signature verification."
    ],
    specificFaqs: [
      {
        question: "Does decoding a JWT verify its signature?",
        answer: "No. Decoding only reveals the Base64URL-encoded header and payload. A server must verify the signature with the correct key and allowed algorithm before trusting any claim."
      },
      {
        question: "Can I see an expired token's claims?",
        answer: "The encoded claims can still be decoded after the exp time. Expiration is a claim to inspect; the decoder does not make the token valid or extend its lifetime."
      },
      {
        question: "Is a decoded JWT payload encrypted?",
        answer: "A normal signed JWT payload is encoded, not encrypted, so its claims can be read by anyone holding the token. Encrypted JWTs use JWE and require the appropriate decryption key."
      }
    ]
  },
  "csv-to-json": {
    seoTitle: "CSV to JSON Converter Online - Convert CSV Rows into JSON | RevaTools Kit",
    h1Heading: "CSV to JSON Converter",
    formulaOrSpec: "CSV Field Parsing with Quoted-Value and Delimiter Handling; JSON Serialization",
    technicalSummary: "Converts comma-separated tabular text into JSON records by using the first row as object keys and subsequent rows as values. Correct CSV parsing must preserve delimiters inside quoted fields, escaped quote characters, empty cells, and line breaks within quoted values.",
    keyParameters: [
      "Header-Based JSON Objects: Uses column names from the header row as keys for each output record.",
      "CSV Quoting Support: Preserves commas, escaped double quotes, and line breaks contained inside quoted fields when supported by the parser.",
      "Array or Record Output: Produces structured JSON from the rows rather than a flattened text replacement.",
      "Browser-Based Conversion: Paste CSV text and inspect the JSON result without uploading spreadsheet data to a conversion server."
    ],
    workflowSteps: [
      "Paste CSV text with a header row into the input area.",
      "Check that the first row contains the column names and that each data row has the expected number of fields.",
      "Run the CSV to JSON conversion and review the generated JSON records.",
      "Copy the JSON output or download it if the tool provides an export option."
    ],
    practicalUseCases: [
      "Turning small spreadsheet exports into JSON fixtures for frontend development and API testing.",
      "Preparing tabular product, contact, or inventory records for applications that accept JSON input.",
      "Converting CSV samples into structured data for scripts, prototypes, and documentation."
    ],
    specificFaqs: [
      {
        question: "How are CSV column names used in the JSON output?",
        answer: "When the input has a header row, each column name becomes a property key and each subsequent row becomes a JSON record containing the corresponding cell values."
      },
      {
        question: "What happens when a CSV value contains a comma?",
        answer: "A comma inside a properly quoted CSV field is part of that field's value, not a column separator. The parser must also handle escaped quotes according to the CSV format."
      },
      {
        question: "Does converting CSV to JSON validate the meaning of my data?",
        answer: "No. Conversion changes the data structure; it does not verify that dates, identifiers, prices, or other values are semantically correct for your application."
      }
    ]
  },
  "canonical-generator": {
    seoTitle: "Canonical URL Generator - Create HTML rel=canonical Tags | RevaTools Kit",
    h1Heading: "Canonical URL Generator",
    formulaOrSpec: "HTML Link Element with rel=canonical and an Absolute Preferred URL",
    technicalSummary: "Creates a canonical link element that identifies the preferred URL for a page when equivalent or duplicate URL variants exist. The generated URL should be absolute, return a crawlable page, and match the site's chosen HTTPS, hostname, path, and trailing-slash conventions.",
    keyParameters: [
      "Absolute Canonical URL: Generates a rel=canonical link using the preferred page URL supplied by the user.",
      "Duplicate URL Consolidation: Helps indicate the preferred URL for equivalent pages with tracking parameters or alternate paths.",
      "HTML Head Snippet: Outputs a link element intended for the document head.",
      "Manual URL Review: Check that the canonical target is correct, indexable, and not redirected or blocked before publishing."
    ],
    workflowSteps: [
      "Enter the full preferred URL for the page, including the https:// scheme and correct hostname.",
      "Review the path, query parameters, hostname, and trailing-slash convention before generating the tag.",
      "Generate and inspect the rel=canonical HTML snippet.",
      "Place one appropriate canonical link element in the page head and confirm that the target URL is the intended preferred page."
    ],
    practicalUseCases: [
      "Setting a preferred URL for pages that can also be reached through tracking parameters such as utm_source.",
      "Keeping canonical signals consistent across trailing-slash or hostname variants of the same page.",
      "Preparing canonical link markup for a CMS template or static HTML page."
    ],
    specificFaqs: [
      {
        question: "Does a canonical tag guarantee that Google will index the selected URL?",
        answer: "No. A canonical tag is a signal, not a directive or indexing guarantee. Search engines may select a different canonical URL based on redirects, internal links, sitemap signals, content similarity, and other evidence."
      },
      {
        question: "Should the canonical URL be absolute or relative?",
        answer: "Use an absolute URL, including the protocol and hostname, so the preferred destination is unambiguous."
      },
      {
        question: "Should every page point its canonical tag to the homepage?",
        answer: "No. A page should generally point to its own preferred URL. Pointing unrelated pages to the homepage can cause search engines to treat those pages as duplicates of the homepage."
      }
    ]
  },
  "markdown-to-html": {
    seoTitle: "Markdown to HTML Converter Online - Convert Markdown into HTML | RevaTools Kit",
    h1Heading: "Markdown to HTML Converter",
    formulaOrSpec: "Markdown Parsing and HTML Serialization",
    technicalSummary: "Converts Markdown source into HTML markup for use in websites, documentation, and content systems. The exact supported syntax depends on the parser configured in the tool; raw HTML handling and sanitization should be reviewed before publishing untrusted input.",
    keyParameters: [
      "Markdown-to-HTML Conversion: Transforms headings, paragraphs, emphasis, links, lists, and other supported Markdown syntax into HTML elements.",
      "Readable HTML Output: Produces markup that can be copied into a page, CMS, or documentation workflow.",
      "GitHub-Flavored Markdown Awareness: Use tables, task lists, fenced code blocks, and other extended syntax only where the active parser supports them.",
      "Output Safety Review: Review generated HTML and sanitize untrusted content before inserting it into a live website."
    ],
    workflowSteps: [
      "Paste or type Markdown source into the editor.",
      "Include supported elements such as headings, links, lists, emphasis, and fenced code blocks.",
      "Run the conversion and inspect the resulting HTML markup.",
      "Copy the HTML and review or sanitize it before adding it to a production page."
    ],
    practicalUseCases: [
      "Converting README content and technical notes into HTML for documentation pages.",
      "Preparing Markdown-authored articles for a CMS or static website that accepts HTML.",
      "Generating HTML snippets from structured notes, lists, and code examples."
    ],
    specificFaqs: [
      {
        question: "Does Markdown to HTML conversion preserve the original Markdown?",
        answer: "The converter produces HTML output from the Markdown input. Keep a separate copy of the Markdown source if you need to edit or reuse it later."
      },
      {
        question: "Does the converter support GitHub-Flavored Markdown tables and task lists?",
        answer: "Support depends on the Markdown parser configured in the tool. Check the rendered output for tables, task lists, and other extensions before using the HTML."
      },
      {
        question: "Is generated HTML safe to publish without checking it?",
        answer: "Do not assume that converted HTML is sanitized. Review the output and use a trusted HTML sanitizer before inserting content from an untrusted source into a live website."
      }
    ]
  },
  "html-to-pdf": {
    seoTitle: "HTML to PDF Converter Online - Export HTML & CSS to A4 PDF | RevaTools Kit",
    h1Heading: "HTML to PDF Converter Online",
    formulaOrSpec: "Client-Side DOM Canvas & PDF Vector Layout Engine (A4, Letter, Legal, A3)",
    technicalSummary: "Renders raw HTML5 markup, inline CSS3 stylesheets, and responsive flexbox/grid layouts into print-ready PDF documents with configurable page dimensions (A4, Letter, Legal, A3), portrait or landscape orientation, and millimeter-accurate page margins.",
    keyParameters: [
      "Page Format Selection: Standard ISO A4 (210 × 297 mm), US Letter (8.5 × 11 in), Legal, and A3 paper dimensions.",
      "Margin & Orientation Control: Switch between Portrait and Landscape modes with customizable edge padding (0mm, 10mm, 20mm, 30mm).",
      "Live Sandbox Preview: Inspect rendered typography, tables, and CSS styles in real time before generating the PDF.",
      "Dual Input Modes: Paste raw HTML/CSS strings directly or upload local .html/.htm files."
    ],
    workflowSteps: [
      "Paste your HTML markup and CSS styles into the code editor or switch to the File tab to upload an .html file.",
      "Select your target paper size (A4, Letter, Legal, or A3) and page orientation (Portrait or Landscape).",
      "Choose your margin profile (None, Compact 10mm, Normal 20mm, or Wide 30mm) and add any optional custom CSS overrides.",
      "Review the live visual preview and click 'Convert to PDF' to download the generated PDF file."
    ],
    practicalUseCases: [
      "Exporting HTML invoices, receipts, and financial billing templates into printable A4 PDF files.",
      "Converting styled HTML documentation, resumes, and reports into shareable offline documents.",
      "Testing print-stylesheet layouts and page-break behavior during frontend web development."
    ],
    specificFaqs: [
      {
        question: "Does the HTML to PDF Converter support inline CSS and custom styling?",
        answer: "Yes. You can include <style> blocks, inline style attributes, and custom CSS rules in the dedicated CSS panel to control fonts, colors, tables, and borders."
      },
      {
        question: "What paper sizes and orientations are supported?",
        answer: "The converter supports ISO A4, A3, US Letter, and US Legal formats in both Portrait (vertical) and Landscape (horizontal) orientations."
      },
      {
        question: "Are my HTML documents uploaded to an external server?",
        answer: "No. All HTML rendering and PDF generation execute locally inside your browser using client-side libraries, keeping confidential invoices and documents private."
      }
    ]
  },
  "json-formatter": {
    seoTitle: "JSON Formatter & Beautifier Online - Format, Validate & Tree View | RevaTools Kit",
    h1Heading: "JSON Formatter, Beautifier & Tree Viewer",
    formulaOrSpec: "RFC 8259 / ECMA-404 Compliant JSON Parser & Serializer",
    technicalSummary: "Parses, formats, validates, and minifies raw JSON payloads according to RFC 8259 standards. Features customizable indentation (2 spaces, 4 spaces, or tabs), interactive collapsible node tree inspection, deep key counting, and one-click production minification.",
    keyParameters: [
      "Configurable Indentation: Beautify JSON with 2-space, 4-space, or tab-indented formatting.",
      "Interactive Tree View: Expand and collapse nested JSON objects and arrays to inspect deep API responses.",
      "One-Click Minification: Strip all whitespace and line breaks to shrink JSON payload size for network transmission.",
      "Syntax Error Pinpointing: Automatically detects trailing commas, unquoted keys, and unclosed brackets."
    ],
    workflowSteps: [
      "Paste your raw or minified JSON string into the input editor or upload a .json file.",
      "Select your preferred indentation style (2 Spaces, 4 Spaces, or Tabs) from the toolbar.",
      "Click 'Format' to beautify the JSON, 'Minify' to compress it, or switch to 'Tree View' to explore nested keys.",
      "Copy the formatted JSON to your clipboard or download it as a clean .json file."
    ],
    practicalUseCases: [
      "Inspecting and formattingminified REST API and GraphQL JSON payloads during backend debugging.",
      "Cleaning up configuration files such as package.json, tsconfig.json, and VS Code settings.",
      "Compressing large JSON datasets into single-line strings before storing them in database columns or environment variables."
    ],
    specificFaqs: [
      {
        question: "Why does my JSON fail to format when there is a trailing comma?",
        answer: "Under the official RFC 8259 JSON specification, trailing commas after the last property in an object or array are invalid. Removing the trailing comma resolves the syntax error."
      },
      {
        question: "What is the difference between 2-space and 4-space JSON indentation?",
        answer: "Both produce identical data structures; 2-space indentation is standard in JavaScript/TypeScript ecosystems (like package.json) for compact readability, while 4-space indentation is common in Python and C# workflows."
      },
      {
        question: "Can this tool handle deeply nested JSON objects and arrays?",
        answer: "Yes. The built-in Tree View allows you to fold and unfold deeply nested object hierarchies and inspect array item counts effortlessly."
      }
    ]
  },
  "json-validator": {
    seoTitle: "JSON Validator & Syntax Linter Online (RFC 8259 Check) | RevaTools Kit",
    h1Heading: "JSON Validator & RFC 8259 Syntax Linter",
    formulaOrSpec: "Strict RFC 8259 / IETF STD 90 Lexical & Structural Validation",
    technicalSummary: "Performs strict lexical and structural validation on JSON documents to identify exact line and column syntax errors, including unescaped control characters, single-quoted strings, trailing commas, and mismatched braces.",
    keyParameters: [
      "Exact Line & Column Diagnostics: Highlights the precise character position where JSON parsing fails.",
      "RFC 8259 Compliance Check: Verifies double-quoted keys, valid primitive types (string, number, boolean, null), and UTF-8 escaping.",
      "Automatic Formatting on Valid Input: Instantly formats valid JSON payloads for visual verification.",
      "Payload Structure Metrics: Displays object depth, key counts, and byte size upon validation."
    ],
    workflowSteps: [
      "Paste the JSON payload you want to test into the validation editor.",
      "Click 'Validate JSON' to run the RFC 8259 lexical and structural parser.",
      "Review the status banner: if invalid, inspect the exact line number and error description provided.",
      "Fix the highlighted syntax issue and copy the verified, clean JSON output."
    ],
    practicalUseCases: [
      "Verifying webhook payloads and third-party API responses before ingesting them into production services.",
      "Debugging malformed JSON strings generated by manual string concatenation or LLM outputs.",
      "Validating static JSON localization files and schema configurations prior to CI/CD deployment."
    ],
    specificFaqs: [
      {
        question: "Are single quotes allowed around keys or strings in valid JSON?",
        answer: "No. Standard JSON (RFC 8259) strictly requires double quotes (\") around both object keys and string values. Single quotes will trigger a syntax validation error."
      },
      {
        question: "Can valid JSON contain comments like // or /* */?",
        answer: "Standard JSON does not support comments. If you need comments in configuration files, formats like JSONC or YAML are used, must be stripped before standard JSON parsing."
      },
      {
        question: "What data types are supported in valid JSON?",
        answer: "JSON supports six data types: strings (double-quoted), numbers (integer or floating-point), booleans (true or false), null, arrays ([]), and objects ({})."
      }
    ]
  },
  "html-formatter": {
    seoTitle: "HTML Formatter, Beautifier & Minifier Online | RevaTools Kit",
    h1Heading: "HTML Formatter, Beautifier & Minifier",
    formulaOrSpec: "DOM Tag Hierarchy Indenter & Whitespace Compression Engine",
    technicalSummary: "Cleans, indents, and formats messy or minified HTML5 markup into readable nested hierarchies, or minifies HTML documents by stripping redundant whitespace, line breaks, and HTML comments to reduce page transfer size.",
    keyParameters: [
      "Hierarchical DOM Indentation: Properly aligns nested block-level and inline HTML5 elements.",
      "Production HTML Minification: Removes comments (<!-- -->), extra spaces, and newlines to shrink HTML payload weight.",
      "Customizable Tab Width: Format markup using 2 spaces, 4 spaces, or tab characters.",
      "Safe Inline Script & Style Handling: Preserves embedded <script> and <style> blocks without corrupting code."
    ],
    workflowSteps: [
      "Paste your raw, unindented, or minified HTML code into the source editor.",
      "Choose your desired indentation level (2 spaces or 4 spaces) and click 'Format / Beautify'.",
      "Alternatively, click 'Minify HTML' to compress the markup into a compact single-line string.",
      "Copy the formatted HTML to your clipboard or download the .html file."
    ],
    practicalUseCases: [
      "Cleaning up auto-generated HTML exported from WYSIWYG editors, CMS platforms, or email builders.",
      "Minifying HTML email templates and static landing pages to improve Time to First Byte (TTFB).",
      "Inspecting unformatted HTML source code during web scraping or frontend debugging."
    ],
    specificFaqs: [
      {
        question: "Does minifying HTML affect how the webpage looks in the browser?",
        answer: "No. Browsers collapse multiple consecutive whitespace characters anyway, so removing redundant newlines, indentation spaces, and HTML comments reduces file size without altering visual rendering."
      },
      {
        question: "Will the HTML Beautifier fix unclosed or mismatched HTML tags?",
        answer: "The beautifier indents tags based on standard HTML5 void elements (such as <img>, <br>, <input>, <meta>) and block nesting rules so you can easily spot any unclosed container tags."
      },
      {
        question: "Is it safe to format confidential HTML email templates here?",
        answer: "Yes. All formatting and minification happen 100% locally in your web browser without sending any markup to a server."
      }
    ]
  },
  "css-formatter": {
    seoTitle: "CSS Formatter, Beautifier & Minifier Online | RevaTools Kit",
    h1Heading: "CSS Formatter, Beautifier & Minifier",
    formulaOrSpec: "CSS3 Rule-Block Parser, Beautifier & Token Minifier",
    technicalSummary: "Formats and indents compressed CSS3 stylesheets for clean readability, or minifies CSS code by stripping block comments, redundant semicolons, and whitespace around selectors, media queries, and keyframe animations.",
    keyParameters: [
      "Selector & Declaration Alignment: Neatly indents CSS selectors, properties, @media queries, and @keyframes.",
      "High-Ratio CSS Minification: Strips /* comments */, whitespace, and unnecessary delimiters to reduce stylesheet byte size.",
      "Size Savings Calculation: View exact character and byte reductions after minifying your stylesheet.",
      "Modern CSS Support: Compatible with CSS Custom Properties (--vars), calc(), clamp(), Grid, and Flexbox syntax."
    ],
    workflowSteps: [
      "Paste your raw or minified CSS stylesheet into the input editor.",
      "Click 'Beautify CSS' to expand and indent all rule blocks and media queries cleanly.",
      "Click 'Minify CSS' to compress the stylesheet into a lightweight production-ready string.",
      "Copy the optimized CSS output or download it as a .css file."
    ],
    practicalUseCases: [
      "Unminifying compressed third-party `bundle.min.css` files to inspect and debug styling rules.",
      "Compressing custom stylesheets before embedding them into critical inline `<style>` tags for Core Web Vitals optimization.",
      "Standardizing CSS formatting across legacy stylesheets in team repositories."
    ],
    specificFaqs: [
      {
        question: "How much file size does CSS minification typically save?",
        answer: "Minifying well-commented, indented CSS typically reduces raw file size by 20% to 40%, directly reducing render-blocking stylesheet download times."
      },
      {
        question: "Does the CSS formatter support @media queries and CSS variables?",
        answer: "Yes. Nested @media, @supports, @keyframes rules, and CSS custom properties (--variable-name) are preserved accurately during both beautification and minification."
      },
      {
        question: "Can I use minified CSS inline inside an HTML <style> tag?",
        answer: "Yes. Inlining minified critical CSS inside the <head> of an HTML document is a best practice for eliminating render-blocking network requests and improving First Contentful Paint (FCP)."
      }
    ]
  },
  "js-minifier": {
    seoTitle: "JavaScript Minifier & Beautifier Online - Compress JS Code | RevaTools Kit",
    h1Heading: "JavaScript Minifier & Code Beautifier",
    formulaOrSpec: "ECMAScript Lexical Whitespace & Comment Stripper / Pretty-Printer",
    technicalSummary: "Compresses JavaScript (ES6+) source code by removing single-line and multi-line comments, collapsing unnecessary whitespace, and tightening operator spacing—or beautifies minified JS snippets into readable indented blocks.",
    keyParameters: [
      "Safe Comment & Whitespace Removal: Strips // and /* */ comments while preserving string literals and regular expressions.",
      "JS Beautifier Mode: Unpack single-line minified JavaScript functions into multi-line indented code.",
      "Compression Ratio Metrics: Instantly compare original byte size vs. minified byte size.",
      "ES6+ Syntax Compatibility: Supports arrow functions, template literals, async/await, and destructuring."
    ],
    workflowSteps: [
      "Paste your JavaScript source code into the editor workspace.",
      "Click 'Minify JS' to strip comments and compress whitespace for production deployment.",
      "Or click 'Beautify JS' to expand compressed JavaScript into readable, indented lines.",
      "Copy the processed JavaScript code or download it directly as a .js file."
    ],
    practicalUseCases: [
      "Compressing inline JavaScript snippets, Google Tag Manager custom HTML scripts, and bookmarklets.",
      "Unpacking minified script snippets to understand control flow and function logic during debugging.",
      "Reducing payload size for lightweight vanilla JS widgets on static websites."
    ],
    specificFaqs: [
      {
        question: "Does JavaScript minification change how my code executes?",
        answer: "No. Minification only removes non-functional characters like comments, extra spaces, and line breaks while keeping string literals and execution logic 100% intact."
      },
      {
        question: "Are template literals and regular expressions safe during minification?",
        answer: "Yes. The lexical parser tracks string quotes (' ', \" \"), template backticks (` `), and regex patterns so whitespace or slashes inside strings are never corrupted."
      },
      {
        question: "Why should I minify JavaScript before putting it in production?",
        answer: "Smaller JavaScript files download faster over mobile networks and reduce browser script parse/compile times, improving Total Blocking Time (TBT) and Interaction to Next Paint (INP)."
      }
    ]
  },
  "uuid-generator": {
    seoTitle: "UUID / GUID Generator Online - Bulk v4 Random UUIDs | RevaTools Kit",
    h1Heading: "UUID v4 / GUID Bulk Generator",
    formulaOrSpec: "RFC 4122 / RFC 9562 Version 4 Cryptographically Random 128-Bit UUID (`xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx`)",
    technicalSummary: "Generates cryptographically strong RFC 4122 / RFC 9562 Version 4 Universally Unique Identifiers (UUIDs / GUIDs) using the browser's hardware-seeded Web Crypto API (`crypto.randomUUID()` / `crypto.getRandomValues()`), with bulk generation, uppercase/lowercase, hyphen, and brace formatting options.",
    keyParameters: [
      "Web Crypto CSPRNG Entropy: Uses cryptographically secure pseudo-random number generation with 122 bits of randomness.",
      "Bulk UUID Generation: Generate from 1 up to 1,000 unique UUIDs simultaneously in a single click.",
      "Custom Formatting Toggles: Switch between lowercase and UPPERCASE, strip hyphens, or wrap in `{braces}` for C#/.NET GUIDs.",
      "RFC 4122 v4 Bit Compliance: Guarantees version nibble `4` and variant bits `8`, `9`, `a`, or `b`."
    ],
    workflowSteps: [
      "Specify the quantity of UUIDs you want to generate (from 1 to 1,000).",
      "Toggle your desired format options: Uppercase letters, Include Hyphens (-), or Include Braces ({}).",
      "Click 'Generate UUIDs' to produce a fresh batch of cryptographically random v4 identifiers.",
      "Copy individual UUIDs or export the entire list to your clipboard or a text file."
    ],
    practicalUseCases: [
      "Generating primary keys and seed data for PostgreSQL, MySQL, MongoDB, and Supabase database migrations.",
      "Creating unique correlation IDs, idempotency keys, and session tokens for API testing in Postman or cURL.",
      "Formatting GUIDs with curly braces `{...}` for Windows Registry keys, COM interfaces, and .NET applications."
    ],
    specificFaqs: [
      {
        question: "What is the probability of a collision with UUID Version 4?",
        answer: "A Version 4 UUID contains 122 random bits, yielding 5.3 × 10^36 possible values. You would need to generate 1 billion UUIDs per second for over 85 years to reach a 50% probability of a single collision."
      },
      {
        question: "How can I tell if a UUID is Version 4?",
        answer: "In the standard 8-4-4-4-12 format (`xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx`), the first character of the third group is always `4`, and the first character of the fourth group (`y`) is always `8`, `9`, `a`, or `b`."
      },
      {
        question: "What is the difference between a UUID and a GUID?",
        answer: "UUID (Universally Unique Identifier, standardized by IETF RFC 4122) and GUID (Globally Unique Identifier, used by Microsoft) refer to the exact same 128-bit identifier specification."
      }
    ]
  },

  // ======================== CALCULATOR TOOLS ========================
  "age-calculator": {
    seoTitle: "Age Calculator Online - Exact Age in Years, Months, Days & Seconds | RevaTools Kit",
    h1Heading: "Exact Chronological Age Calculator",
    formulaOrSpec: "Gregorian Calendar Leap-Year Aware Date Delta Algorithm (Years, Months, Weeks, Days, Hours, Minutes, Seconds)",
    technicalSummary: "Calculates exact chronological age between a date of birth and any target reference date, accounting accurately for 28/29-day February leap years (divisible by 4, 100, and 400 rules) and varying 30/31-day calendar months.",
    keyParameters: [
      "Complete Breakdown: Displays exact age in years, months, and days alongside total weeks, total days, total hours, and total seconds lived.",
      "Next Birthday Countdown: Calculates the exact number of months and days remaining until your next birthday and the day of the week it falls on.",
      "Custom Target Date: Compute age as of today or any historical/future cutoff date for exam eligibility and retirement planning.",
      "Leap Year Accuracy: Automatically adjusts for February 29 leap day occurrences across any century."
    ],
    workflowSteps: [
      "Select or enter your Date of Birth (Day, Month, and Year).",
      "Choose the 'Age at the Date of' target (defaults to today's date, or pick any past/future date).",
      "View your exact chronological age broken down into years, months, days, total weeks, and total hours.",
      "Check the upcoming birthday countdown card or copy the summary for official forms."
    ],
    practicalUseCases: [
      "Verifying exact age eligibility as of a specific cutoff date for government exams (UPSC, SSC, banking), school admissions, and sports tournaments.",
      "Calculating chronological age for medical assessments, pediatric growth charts, and insurance policies.",
      "Finding the exact number of days, weeks, or hours lived for milestone birthdays and anniversaries."
    ],
    specificFaqs: [
      {
        question: "How does the Age Calculator handle leap years and February 29?",
        answer: "The calculator uses the official Gregorian calendar rules (a year is a leap year if divisible by 4, except century years unless divisible by 400), ensuring exact day counts across leap years."
      },
      {
        question: "Can I calculate my age on a specific future or past date?",
        answer: "Yes. Simply change the target reference date field to any past or future date to verify your exact age on an exam cutoff date or retirement date."
      },
      {
        question: "Why do different months affect the remaining days count?",
        answer: "Because calendar months have 28, 29, 30, or 31 days, chronological age calculates full completed calendar months first and then counts the exact remaining days in the current month."
      }
    ]
  },
  "bmi-calculator": {
    seoTitle: "BMI Calculator Online - Body Mass Index & Healthy Weight Chart | RevaTools Kit",
    h1Heading: "BMI Calculator (Metric & US Imperial)",
    formulaOrSpec: "WHO Adult BMI Formula: BMI = weight (kg) / [height (m)]²  |  Imperial: 703 × weight (lb) / [height (in)]²",
    technicalSummary: "Calculates Body Mass Index (BMI) using both Metric (kilograms and centimeters) and US Imperial (pounds, feet, and inches) units, mapping the score against World Health Organization (WHO) adult weight categories and computing your healthy target weight range.",
    keyParameters: [
      "Dual Unit Systems: Switch seamlessly between Metric (kg / cm) and Imperial (lbs / ft + in) measurements.",
      "WHO Category Classification: Instantly classifies scores into Underweight (<18.5), Normal Weight (18.5–24.9), Overweight (25.0–29.9), and Obesity classes (≥30.0).",
      "Healthy Weight Range Target: Computes the exact minimum and maximum healthy weight (for BMI 18.5 to 24.9) for your specific height.",
      "BMI Prime & Ponderal Index: Provides supplementary body mass ratios for deeper health context."
    ],
    workflowSteps: [
      "Select your preferred measurement unit: Metric (kg & cm) or Imperial (lbs, feet & inches).",
      "Enter your current body weight and height using the input fields or sliders.",
      "Review your calculated BMI score and its corresponding WHO classification badge.",
      "Compare your weight against the recommended normal weight range for your height."
    ],
    practicalUseCases: [
      "Screening adult weight status against World Health Organization (WHO) and NIH clinical BMI thresholds.",
      "Setting realistic weight-loss or muscle-gain target ranges based on height.",
      "Converting between Imperial (lbs/ft/in) and Metric (kg/cm) body mass measurements for fitness tracking."
    ],
    specificFaqs: [
      {
        question: "What is the mathematical formula used to calculate BMI?",
        answer: "In the metric system, BMI equals weight in kilograms divided by height in meters squared (BMI = kg / m²). In the US imperial system, BMI equals 703 × weight in pounds divided by height in inches squared."
      },
      {
        question: "What is considered a normal, healthy BMI range for adults?",
        answer: "According to the World Health Organization (WHO), a normal healthy adult BMI falls between 18.5 and 24.9 kg/m². Below 18.5 is classified as underweight, 25.0 to 29.9 as overweight, and 30.0 or higher as obesity."
      },
      {
        question: "Does BMI distinguish between muscle mass and body fat?",
        answer: "No. BMI is a height-to-weight screening index and does not directly measure body fat percentage. Strength athletes with high muscle mass may register a BMI above 25.0 despite having low body fat."
      }
    ]
  },
  "emi-calculator": {
    seoTitle: "EMI Calculator Online - Home, Car & Personal Loan Monthly EMI | RevaTools Kit",
    h1Heading: "Loan EMI & Interest Amortization Calculator",
    formulaOrSpec: "Reducing-Balance EMI Formula: EMI = P × r × (1 + r)^n / [(1 + r)^n − 1]",
    technicalSummary: "Computes Equated Monthly Installments (EMI), total interest payable, total repayment cost, and principal-to-interest breakdown ratios for home mortgages, auto loans, and personal loans using the standard reducing-balance amortization formula.",
    keyParameters: [
      "Standard Reducing-Balance Formula: Accurately computes monthly EMI from Principal (P), Monthly Interest Rate (r = Annual Rate / 12 / 100), and Tenure in months (n).",
      "Principal vs. Interest Split: Visualizes the exact percentage of your total payment that goes toward interest charges vs. loan principal.",
      "Flexible Tenure Input: Calculate loan schedules in either years (1–30 years) or months (1–360 months).",
      "Multi-Currency Support: Format loan figures cleanly for USD ($), INR (₹), EUR (€), GBP (£), and more."
    ],
    workflowSteps: [
      "Enter the total Loan Principal Amount you plan to borrow.",
      "Input the annual Interest Rate (%) offered by your bank or lender.",
      "Specify the Loan Tenure in years or months.",
      "Review your exact Monthly EMI, Total Interest Payable, and Total Repayment Amount instantly."
    ],
    practicalUseCases: [
      "Comparing monthly mortgage payments across 15-year, 20-year, and 30-year home loan tenures.",
      "Evaluating auto loan and personal loan offers from different banks before signing a loan agreement.",
      "Calculating how much total interest you can save by choosing a shorter repayment tenure."
    ],
    specificFaqs: [
      {
        question: "What is the exact formula for calculating loan EMI?",
        answer: "The standard formula is EMI = [P × r × (1 + r)^n] / [(1 + r)^n - 1], where P is the principal loan amount, r is the monthly interest rate (Annual Rate ÷ 12 ÷ 100), and n is the total number of monthly installments."
      },
      {
        question: "Why does a larger portion of my EMI go toward interest in the early years?",
        answer: "Under a reducing-balance loan, interest each month is calculated on the remaining unpaid principal. Since the outstanding balance is highest at the start of the loan, early EMIs consist mostly of interest, while later EMIs pay down mostly principal."
      },
      {
        question: "How does increasing loan tenure affect my EMI and total interest?",
        answer: "Extending the loan tenure lowers your monthly EMI payment, but significantly increases the total cumulative interest paid over the life of the loan."
      }
    ]
  },
  "sip-calculator": {
    seoTitle: "SIP Calculator Online - Mutual Fund SIP Maturity & Wealth Gain | RevaTools Kit",
    h1Heading: "SIP Mutual Fund Return & Compounding Calculator",
    formulaOrSpec: "Annuity Due Compounding Formula: M = P × [((1 + i)^n − 1) / i] × (1 + i)",
    technicalSummary: "Projects the future maturity value, total invested capital, and wealth gained from Systematic Investment Plans (SIP) and lump-sum mutual fund investments based on monthly contribution amount, expected annual CAGR return, and investment horizon.",
    keyParameters: [
      "Monthly SIP & Lump-Sum Modes: Switch between recurring monthly SIP contributions and one-time lump-sum investments.",
      "Compounded Wealth Breakdown: Clearly separates your Total Invested Amount from Estimated Wealth Returns.",
      "Long-Term Horizon Modeling: Simulate compounding growth from 1 year up to 40 years at any expected annual return rate (CAGR).",
      "Inflation & Step-Up Insights: Understand how consistent monthly investing leverages rupee/dollar cost averaging."
    ],
    workflowSteps: [
      "Enter your Monthly Investment (SIP) amount or switch to Lump-Sum mode.",
      "Set the Expected Annual Return Rate (% p.a.) based on historical equity, index, or debt fund performance.",
      "Select your Investment Duration in years.",
      "Inspect your Total Invested Capital, Estimated Compounded Returns, and Final Maturity Value."
    ],
    practicalUseCases: [
      "Planning long-term retirement portfolios, children's education funds, and index fund wealth goals.",
      "Comparing the final corpus of a 10-year vs. 20-year monthly mutual fund SIP.",
      "Evaluating the difference between starting a monthly SIP vs. investing a one-time lump sum."
    ],
    specificFaqs: [
      {
        question: "How are mutual fund SIP returns calculated?",
        answer: "SIP returns use the future value of an annuity-due formula: M = P × ({[1 + i]^n – 1} / i) × (1 + i), where P is the monthly SIP amount, i is the periodic monthly return rate (annual rate ÷ 12 ÷ 100), and n is the total number of investment months."
      },
      {
        question: "What is the advantage of a monthly SIP over a lump-sum investment?",
        answer: "A monthly SIP practices dollar/rupee-cost averaging by purchasing more fund units when market prices dip and fewer units when prices peak, reducing market-timing risk."
      },
      {
        question: "Are mutual fund SIP returns guaranteed?",
        answer: "Equity and debt mutual fund returns are market-linked and not fixed. The SIP calculator models projected wealth based on your chosen expected annual CAGR."
      }
    ]
  },
  "etsy-fee-calculator": {
    seoTitle: "Etsy Fee Calculator Online - 6.5% Transaction, Listing & Offsite Ads Profit | RevaTools Kit",
    h1Heading: "Etsy Seller Fee & Net Profit Margin Calculator",
    formulaOrSpec: "Etsy Fee Structure: $0.20 Listing Fee + 6.5% Transaction Fee + Payment Processing (3% + $0.25) + Optional 12%/15% Offsite Ads",
    technicalSummary: "Calculates exact Etsy seller fees, total revenue, net profit, and profit margin percentage per order—accounting for the $0.20 listing fee, 6.5% transaction fee on item price and shipping, Etsy Payments processing fee, cost of goods sold (COGS), and 12%/15% Offsite Ads fees.",
    keyParameters: [
      "Complete Etsy Fee Breakdown: Automatically computes the $0.20 listing fee, 6.5% transaction fee (including shipping), and Etsy Payments processing fees.",
      "Offsite Ads Toggle (12% / 15%): Simulate orders attributed to Etsy Offsite Ads to ensure your pricing stays profitable.",
      "COGS & Shipping Cost Deduction: Factor in materials, packaging, and actual shipping label costs to see true net profit.",
      "Net Margin & ROI Calculation: Displays exact net profit per sale and percentage profit margin."
    ],
    workflowSteps: [
      "Enter your Item Selling Price and the Shipping Charge billed to the buyer.",
      "Input your Item Cost (materials/labor) and your actual Shipping Label Cost.",
      "Configure your Payment Processing fee tier (default US 3% + $0.25) and toggle Offsite Ads (None, 15%, or 12%) if applicable.",
      "Review your itemized Etsy Fees, Total Cost, Net Profit ($), and Net Profit Margin (%)."
    ],
    practicalUseCases: [
      "Pricing handmade goods, digital downloads, Print-on-Demand (POD) shirts, and vintage items on Etsy.",
      "Checking how Etsy's 15% or 12% Offsite Ads fee impacts net profit margins before running store discounts.",
      "Comparing free-shipping vs. separate-shipping pricing strategies on Etsy listings."
    ],
    specificFaqs: [
      {
        question: "How much does Etsy charge per sale in total fees?",
        answer: "For a standard US seller using Etsy Payments, Etsy charges a $0.20 listing fee, a 6.5% transaction fee on the total order amount (including shipping and gift wrap), plus a 3% + $0.25 payment processing fee—totaling roughly 9.5% + $0.45 per single-item order."
      },
      {
        question: "Does Etsy charge the 6.5% transaction fee on shipping charges too?",
        answer: "Yes. Etsy applies the 6.5% transaction fee to both the item sale price and the shipping amount charged to the customer."
      },
      {
        question: "How do Etsy Offsite Ads fees (12% vs. 15%) work?",
        answer: "If a buyer clicks an Etsy Offsite Ad (on Google, Facebook, Instagram, or Pinterest) and purchases from your shop within 30 days, Etsy charges a 15% fee on the order total (or 12% if your shop made $10,000+ USD in the past 365 days), capped at $100 per order."
      }
    ]
  },

  "xml-sitemap": {
    seoTitle: "XML Sitemap Generator - Create Search Engine Sitemap Files | RevaTools Kit",
    h1Heading: "XML Sitemap Generator",
    formulaOrSpec: "Sitemaps XML Protocol: urlset, url, loc, lastmod, changefreq, priority",
    technicalSummary: "Builds an XML sitemap from a list of page URLs and optional metadata. Sitemap files help search engines discover canonical pages, but submitting a sitemap does not guarantee crawling or indexing. Keep URLs absolute, indexable, and consistent with each page's canonical tag.",
    keyParameters: [
      "Absolute Page URLs: Add the preferred HTTPS URL for each page that should be discoverable by search engines.",
      "Optional URL Metadata: Add last-modified dates and supported optional fields only when they reflect real page information.",
      "XML Structure: Produces sitemap markup using the standard urlset and url elements.",
      "Indexing Expectations: A sitemap is a discovery hint, not a command to index every listed URL."
    ],
    workflowSteps: [
      "Collect the canonical URLs of the pages you want search engines to discover.",
      "Paste the URLs into the generator and add optional metadata only when you know it is accurate.",
      "Generate the XML and check that every loc value is an absolute URL with the correct hostname and protocol.",
      "Save the sitemap as sitemap.xml, publish it at your site root, and submit its URL in Google Search Console or Bing Webmaster Tools."
    ],
    practicalUseCases: [
      "Creating a sitemap for a new website or static site before submitting it to search engines.",
      "Preparing a refreshed sitemap after adding important tools, articles, or landing pages.",
      "Checking that a sitemap contains canonical URLs rather than redirected, blocked, or duplicate variants."
    ],
    specificFaqs: [
      { question: "Does submitting an XML sitemap guarantee that Google will index every URL?", answer: "No. A sitemap helps Google discover URLs, but it does not guarantee crawling, indexing, or ranking. Pages still need to be accessible, useful, canonical, and eligible for indexing." },
      { question: "Which URLs should I include in a sitemap?", answer: "Include the preferred canonical URLs of pages you want search engines to discover. Avoid redirecting URLs, blocked pages, duplicate variants, and pages marked noindex." },
      { question: "Do priority and changefreq make Google crawl a page sooner?", answer: "No. Google ignores the priority and changefreq values in XML sitemaps. Use accurate lastmod values when a page's content has genuinely changed." }
    ]
  },
  "robots-txt": {
    seoTitle: "Robots.txt Generator - Create Search Crawler Rules | RevaTools Kit",
    h1Heading: "Robots.txt Generator",
    formulaOrSpec: "Robots Exclusion Protocol: User-agent, Allow, Disallow, Sitemap",
    technicalSummary: "Creates robots.txt directives that tell compliant crawlers which URL paths they may request. Robots.txt is not an access-control system and a Disallow rule does not reliably remove a URL from search results. Keep important resources crawlable and publish the file at the site's root.",
    keyParameters: [
      "Crawler-Specific Rules: Set directives for all crawlers or named user agents.",
      "Path-Level Controls: Use Allow and Disallow rules to guide crawler access to URL paths.",
      "Sitemap Reference: Add the absolute sitemap URL so crawlers can discover the site's URL inventory.",
      "Security Warning: Never rely on robots.txt to hide private files, block access, or remove indexed URLs."
    ],
    workflowSteps: [
      "Choose whether the rules should apply to all crawlers or a named user agent.",
      "Add the URL paths that crawlers may access or should avoid requesting.",
      "Add the absolute sitemap URL if the site has a published XML sitemap.",
      "Generate the file, save it as robots.txt, publish it at the root of the hostname, and test important paths before release."
    ],
    practicalUseCases: [
      "Creating a basic robots.txt file for a new website.",
      "Reducing crawler requests to non-public utility paths that do not need to be crawled.",
      "Adding a sitemap reference and reviewing crawler rules before a site deployment."
    ],
    specificFaqs: [
      { question: "Does Disallow in robots.txt remove a page from Google?", answer: "No. Disallow prevents compliant crawlers from requesting a path, but the URL may still appear in search results if discovered elsewhere. Use an appropriate noindex method on a crawlable page or remove the page when it should not appear." },
      { question: "Can robots.txt protect private files or admin pages?", answer: "No. Robots.txt is public guidance for compliant crawlers, not authentication or access control. Protect private content with server-side authorization." },
      { question: "Where should robots.txt be published?", answer: "Publish it at the root of the relevant hostname, such as https://example.com/robots.txt. Subdirectory copies do not control the whole hostname." }
    ]
  },
  "meta-tag": {
    seoTitle: "Meta Tag Generator - Create SEO, Open Graph and Twitter Tags | RevaTools Kit",
    h1Heading: "SEO Meta Tag Generator",
    formulaOrSpec: "HTML Metadata: title, meta description, robots, Open Graph and Twitter Card properties",
    technicalSummary: "Creates HTML metadata snippets for page titles, descriptions, crawler directives, and social sharing previews. Search engines may rewrite titles and snippets, so generated text should accurately describe the visible page and should not promise rankings or click-through results.",
    keyParameters: [
      "Search Snippet Metadata: Draft a page title and meta description that describe the page's actual content.",
      "Social Sharing Tags: Prepare Open Graph and Twitter Card properties for link previews.",
      "Crawler Directives: Generate supported robots metadata such as index, noindex, follow, or nofollow.",
      "HTML Head Output: Produces tags intended for the head section of the relevant page."
    ],
    workflowSteps: [
      "Enter the page title, description, canonical URL, and other details requested by the form.",
      "Add social sharing information such as the preview title, description, and image URL if available.",
      "Choose crawler directives carefully and review the generated HTML tags.",
      "Add the tags to the correct page head, then inspect the live source and social preview after publishing."
    ],
    practicalUseCases: [
      "Preparing unique title and description tags for tool pages and landing pages.",
      "Creating Open Graph and Twitter Card metadata for pages shared on social platforms.",
      "Reviewing noindex or follow directives before deploying a page template."
    ],
    specificFaqs: [
      { question: "Does adding meta keywords improve Google rankings?", answer: "No. Google does not use the meta keywords tag as a ranking signal. Focus on an accurate title, useful page content, and a clear description." },
      { question: "Does a meta description guarantee the exact search snippet?", answer: "No. Search engines may create a different snippet from page content when they think it better matches a search query." },
      { question: "Should every page use the same title and description?", answer: "No. Give important pages distinct metadata that accurately summarizes each page's own content and purpose." }
    ]
  },
  "meta-analyzer": {
    seoTitle: "Meta Tag Analyzer - Check Page Titles, Descriptions and Robots Tags | RevaTools Kit",
    h1Heading: "Meta Tag Analyzer",
    formulaOrSpec: "HTML Head Inspection: title, description, canonical, robots, Open Graph and Twitter metadata",
    technicalSummary: "Inspects page metadata to help identify missing or repeated titles, descriptions, canonical URLs, crawler directives, and social preview fields. A metadata check is only one part of an SEO audit; it does not measure content quality, backlinks, page experience, or actual indexing status.",
    keyParameters: [
      "Title and Description Review: Check whether key search snippet fields are present and readable.",
      "Canonical Inspection: Review the declared preferred URL and compare it with the page being analyzed.",
      "Robots Directive Check: Identify index, noindex, follow, or nofollow instructions when available.",
      "Social Metadata Review: Inspect Open Graph and Twitter Card fields used by link previews."
    ],
    workflowSteps: [
      "Enter the published page URL accepted by the analyzer.",
      "Run the inspection and review the title, description, canonical, robots, and social metadata results.",
      "Compare the reported canonical URL and crawler directives with the intended page settings.",
      "Fix confirmed issues in the page template, publish the changes, and analyze the live URL again."
    ],
    practicalUseCases: [
      "Checking whether a newly published tool page has its own title and description.",
      "Finding missing canonical or robots metadata across important landing pages.",
      "Reviewing Open Graph and Twitter fields before sharing a page."
    ],
    specificFaqs: [
      { question: "Can a meta tag analyzer tell me whether Google indexed a page?", answer: "No. It inspects page metadata. Use Google Search Console URL Inspection to check Google's crawl and indexing information." },
      { question: "Why can a page have a correct title but still not rank?", answer: "A title is only one signal. Search visibility also depends on page usefulness, content relevance, technical access, competition, links, and other factors." },
      { question: "Should a canonical tag point to the homepage?", answer: "Usually not. Each unique page should point to its own preferred URL unless it is a duplicate or alternate version of another page." }
    ]
  },
  "keyword-density": {
    seoTitle: "Keyword Density Checker - Analyze Word Frequency in Text | RevaTools Kit",
    h1Heading: "Keyword Density Checker",
    formulaOrSpec: "Keyword Density (%) = Keyword Occurrences / Total Words × 100",
    technicalSummary: "Counts words and keyword occurrences in a text sample and calculates their share of the total word count. Keyword density is a descriptive measurement, not a Google ranking formula; write naturally and avoid repeating phrases just to reach a target percentage.",
    keyParameters: [
      "Word Frequency: Counts how often individual words or phrases appear in the supplied text.",
      "Density Percentage: Calculates the share of the total word count represented by a keyword.",
      "Content Review: Helps locate repeated terms and phrases that may make a draft sound unnatural.",
      "No Fixed Target: There is no universal keyword-density percentage that guarantees better rankings."
    ],
    workflowSteps: [
      "Paste the article or page draft into the text analyzer.",
      "Run the analysis and review the total word count and most frequent words or phrases.",
      "Check the occurrence count and density percentage for the terms relevant to the page topic.",
      "Edit repeated or awkward phrases for clarity, then recheck the draft without forcing a fixed density target."
    ],
    practicalUseCases: [
      "Reviewing whether a draft repeats a target phrase too often.",
      "Comparing word frequency across revisions of a landing page or article.",
      "Finding recurring terms before editing a page for readability."
    ],
    specificFaqs: [
      { question: "What is the ideal keyword density for SEO?", answer: "There is no fixed ideal percentage. Use relevant terms naturally where they help readers understand the page, and avoid keyword stuffing." },
      { question: "How is keyword density calculated?", answer: "A common calculation is keyword occurrences divided by total words, multiplied by 100. Tools may count exact phrases and word variants differently." },
      { question: "Does high keyword density improve rankings?", answer: "No. Repeating a keyword does not guarantee rankings and can make content less useful. Focus on answering the searcher's question clearly." }
    ]
  },
  "hreflang-generator": {
    seoTitle: "Hreflang Tag Generator - Create Multilingual SEO Link Tags | RevaTools Kit",
    h1Heading: "Hreflang Tag Generator",
    formulaOrSpec: "HTML rel=alternate hreflang Links with Language and Optional Region Codes",
    technicalSummary: "Creates alternate-language link annotations that help search engines understand equivalent localized or regional page versions. Each version should reference itself and its alternatives, use valid language-region codes, and point to canonical, indexable pages with equivalent content.",
    keyParameters: [
      "Language and Region Codes: Add valid language codes and optional region subtags such as en-US or pt-BR.",
      "Reciprocal Annotations: Each localized page should list the relevant alternate versions, including itself.",
      "x-default Option: Set a fallback URL for users whose language or region does not match a listed version.",
      "Canonical Consistency: Hreflang targets should be indexable canonical URLs, not redirects or blocked pages."
    ],
    workflowSteps: [
      "List the absolute canonical URLs for each language or regional version of the same page.",
      "Assign the correct language code and optional region code to every URL.",
      "Add the x-default URL if the site has a suitable language selector or fallback page.",
      "Generate the tags and place the same reciprocal alternate set on every corresponding localized page."
    ],
    practicalUseCases: [
      "Building hreflang tags for a website with translated page paths.",
      "Connecting regional editions such as en-US, en-GB, and pt-BR.",
      "Checking that all language versions point to the correct canonical pages."
    ],
    specificFaqs: [
      { question: "Does hreflang translate a page or guarantee ranking in another country?", answer: "No. Hreflang only signals which alternate page is intended for a language or region. The page content must already be localized and useful to the target audience." },
      { question: "Should each localized page include a link to itself?", answer: "Yes. Each page in a hreflang cluster should include a self-referencing hreflang entry and reciprocal links to the other relevant versions." },
      { question: "What does x-default mean?", answer: "x-default identifies a fallback page for users whose language or region is not specifically covered by the other hreflang entries." }
    ]
  },
  "text-to-slug-generator": {
    seoTitle: "Text to Slug Generator - Create Clean SEO-Friendly URL Slugs | RevaTools Kit",
    h1Heading: "SEO-Friendly URL Slug Generator",
    formulaOrSpec: "URL Slug Normalization: lowercase text, normalized separators, and URL-safe characters",
    technicalSummary: "Converts page titles and text into readable URL path slugs by normalizing characters and separators. A good slug is concise, descriptive, stable, and easy for people to understand; changing an existing live URL should be accompanied by a relevant redirect.",
    keyParameters: [
      "Readable Slugs: Convert a title or phrase into a concise URL path segment.",
      "Separator Options: Choose the separator style supported by the tool, such as hyphens.",
      "Character Cleanup: Remove or normalize punctuation and unsupported characters according to the selected settings.",
      "URL Stability: Keep published slugs stable and redirect old URLs when a permanent change is necessary."
    ],
    workflowSteps: [
      "Enter the page title, headline, or phrase you want to turn into a URL slug.",
      "Choose the separator and cleanup options available in the generator.",
      "Generate the slug and check that it remains readable and accurately describes the page.",
      "Use the slug in the page URL and add a permanent redirect if you are replacing an existing live URL."
    ],
    practicalUseCases: [
      "Creating readable URL paths for articles, product pages, and tool landing pages.",
      "Preparing consistent slugs when publishing content in a CMS.",
      "Cleaning titles before creating new URLs for a multilingual website."
    ],
    specificFaqs: [
      { question: "Are hyphens or underscores better in URL slugs?", answer: "Hyphens are the standard choice for separating words in readable URLs. Keep the slug short and descriptive." },
      { question: "Should I change an old URL to improve its slug?", answer: "Only when there is a clear reason. If you change a published URL, add a permanent redirect from the old URL and update internal links and canonical references." },
      { question: "Does an SEO-friendly slug guarantee a higher ranking?", answer: "No. A readable URL helps users and search engines understand the page, but it does not guarantee rankings or indexing." }
    ]
  },
  "word-character-counter": {
    seoTitle: "Word and Character Counter - Count Words, Sentences and Reading Time | RevaTools Kit",
    h1Heading: "Word & Character Counter",
    formulaOrSpec: "Text Metrics: word count, character count, sentence count, paragraph count, and estimated reading time",
    technicalSummary: "Analyzes a text sample and reports practical length and readability metrics, including words, characters, sentences, spaces, paragraphs, and estimated reading or speaking time. Counts can vary slightly depending on how punctuation, whitespace, and Unicode characters are treated.",
    keyParameters: [
      "Word and Character Counts: Check total words and characters, including spaces where the counter provides that metric.",
      "Sentence and Paragraph Metrics: Review sentence and paragraph totals for a quick draft-length check.",
      "Reading and Speaking Estimates: Estimate how long the supplied text may take to read or present.",
      "Live Draft Review: Edit the text and compare the updated metrics as the content changes."
    ],
    workflowSteps: [
      "Paste or type your draft into the text input area.",
      "Review the word, character, sentence, space, and paragraph counts displayed by the tool.",
      "Check the estimated reading or speaking time if you are preparing a script or presentation.",
      "Edit the draft to meet the length requirements of your form, caption, article, or script."
    ],
    practicalUseCases: [
      "Checking character limits for social posts, profile bios, and form fields.",
      "Estimating reading or presentation time for scripts, speeches, and lesson notes.",
      "Comparing article and essay drafts against a target word count."
    ],
    specificFaqs: [
      { question: "Does the character count include spaces?", answer: "Check the separate character metrics shown by the tool. Some counters display both characters with spaces and characters without spaces." },
      { question: "How is reading time estimated?", answer: "Reading time is usually estimated from the word count and an assumed reading speed. Speaking time may use a different words-per-minute assumption." },
      { question: "Why can word counts differ between tools?", answer: "Counters may treat hyphenated words, apostrophes, punctuation, and Unicode characters differently. Use the same counter when comparing drafts." }
    ]
  },

  "pdf-compressor": {
    seoTitle: "PDF Compressor - Lossless PDF Size Optimization | RevaTools Kit",
    h1Heading: "PDF Compressor",
    formulaOrSpec: "qpdf WebAssembly: lossless stream compression and PDF object streams",
    technicalSummary: "Optimizes PDF structure in your browser with qpdf WebAssembly using lossless stream compression and object streams. It does not downsample embedded images, and already-optimized PDFs may not become smaller. The original file remains unchanged.",
    keyParameters: [
      "Local Processing: The selected PDF is processed in the browser using WebAssembly rather than uploaded to a server.",
      "Compression Level: Choose low, medium, or high optimization settings that map to the engine's compression level.",
      "Lossless Output: The tool optimizes PDF streams and object structures without intentionally reducing image resolution.",
      "Honest Size Reporting: If the optimized file is not smaller, the tool reports that no size savings were achieved instead of presenting a larger file as compressed."
    ],
    workflowSteps: [
      "Select a PDF file from your device and check that it opens correctly.",
      "Choose the low, medium, or high compression setting.",
      "Run compression and wait for the browser-based qpdf engine to finish.",
      "Download the optimized PDF only when it is smaller, then open it to confirm the document still displays correctly."
    ],
    practicalUseCases: [
      "Reducing the size of text-heavy PDFs before attaching them to emails or online forms.",
      "Optimizing generated PDF documents for website downloads when structural compression can help.",
      "Checking whether an existing PDF still has room for lossless size reduction."
    ],
    specificFaqs: [
      { question: "Does this PDF compressor reduce image resolution?", answer: "No. It uses lossless PDF stream and object optimization and does not intentionally downsample embedded images. Image-heavy PDFs may show little or no size reduction." },
      { question: "Why did my PDF not become smaller?", answer: "The file may already be optimized, or most of its size may come from embedded images that are not recompressed. The tool reports when it cannot produce a smaller file." },
      { question: "Are my PDF files uploaded to a server?", answer: "No. The selected file is processed in your browser with WebAssembly. The original file is not modified." }
    ]
  },
  "pdf-password-protector": {
    seoTitle: "PDF Password Protector - AES-256 PDF Encryption | RevaTools Kit",
    h1Heading: "PDF Password Protector",
    formulaOrSpec: "PDF Standard Security Handler: 256-bit AES encryption with user and owner passwords",
    technicalSummary: "Encrypts a PDF in the browser with 256-bit AES protection using qpdf WebAssembly. Set a user password to open the document and an optional owner password for document-level control. Passwords must contain at least eight characters.",
    keyParameters: [
      "AES-256 Encryption: Applies 256-bit encryption to the output PDF.",
      "User Password: Requires the reader to enter the user password before opening the protected document.",
      "Owner Password: Supports a separate owner password; if omitted, the user password is used for both roles.",
      "Password Validation: Requires passwords to contain at least eight characters and checks the generated PDF's encryption state."
    ],
    workflowSteps: [
      "Choose the PDF file you want to protect.",
      "Enter a user password with at least eight characters and confirm it.",
      "Optionally enter a separate owner password, also at least eight characters long.",
      "Apply protection and download the encrypted PDF. Reopen it in a PDF reader to confirm that the password prompt appears."
    ],
    practicalUseCases: [
      "Protecting PDF statements, reports, and documents before sharing them with an intended recipient.",
      "Adding password-based access protection to internal business documents.",
      "Creating an encrypted copy of a PDF while keeping the original file unchanged."
    ],
    specificFaqs: [
      { question: "What encryption does the PDF password protector use?", answer: "The tool requests 256-bit AES encryption from qpdf WebAssembly and verifies that the generated file is encrypted and requires a password." },
      { question: "How long must the password be?", answer: "The user password must be at least eight characters. If you set a separate owner password, it must also be at least eight characters." },
      { question: "Are passwords or PDF files sent to a server?", answer: "No. The file and password are processed in your browser using WebAssembly. Keep your password safe because the tool cannot recover it later." }
    ]
  },
  "pdf-unlock-tool": {
    seoTitle: "PDF Unlock Tool - Remove PDF Password with the Correct Password | RevaTools Kit",
    h1Heading: "PDF Unlock Tool",
    formulaOrSpec: "qpdf WebAssembly: verify encryption, decrypt with supplied password, and verify output",
    technicalSummary: "Removes encryption from a PDF in your browser when you provide the correct password. The tool checks the source and output encryption states. It does not crack, recover, or bypass an unknown password.",
    keyParameters: [
      "Correct Password Required: Enter the password that currently opens the protected PDF.",
      "Encryption Detection: Checks whether the selected PDF is encrypted before attempting to unlock it.",
      "Output Verification: Confirms that the downloaded result is no longer encrypted.",
      "Local Processing: Uses qpdf WebAssembly in the browser; the original PDF remains unchanged."
    ],
    workflowSteps: [
      "Select the encrypted PDF from your device.",
      "If the file is protected, enter the correct password used to open it.",
      "Run the unlock operation and wait for the browser-based engine to decrypt the document.",
      "Download the unlocked PDF and open it again to confirm that it no longer asks for the password."
    ],
    practicalUseCases: [
      "Removing a known password from a PDF you own before archiving or editing it.",
      "Preparing a password-protected document for a workflow that does not support encrypted PDFs.",
      "Creating an unlocked working copy while keeping the protected original."
    ],
    specificFaqs: [
      { question: "Can this tool unlock a PDF without its password?", answer: "No. You must provide the correct password. The tool does not crack passwords or bypass unknown encryption." },
      { question: "How can I confirm the PDF is unlocked?", answer: "The tool checks that the output file is no longer encrypted. You should also open the downloaded PDF in a reader to verify it." },
      { question: "Are my PDF files uploaded?", answer: "No. The selected file is processed locally in your browser with WebAssembly." }
    ]
  },
};

function limitSeoTitle(value: string): string {
  const normalized = value.replace(/\s+/g, " ").trim();
  if (normalized.length <= 70) return normalized;
  const brand = " | RevaTools Kit";
  const unbranded = normalized.replace(/\s*\|\s*RevaTools Kit$/i, "");
  const available = 70 - brand.length;
  const shortened = unbranded.slice(0, available - 1).replace(/\s+\S*$/, "").replace(/[|:, -]+$/, "");
  return shortened + brand;
}

function limitMetaDescription(value: string): string {
  const normalized = value.replace(/\s+/g, " ").trim();
  if (normalized.length <= 155) return normalized;
  return normalized.slice(0, 154).replace(/\s+\S*$/, "").replace(/[.,;: ]+$/, "") + "…";
}

// Intelligent domain-specific generator for all remaining tools based on their exact ID, category, description, and functionality
function buildRichToolSeo(tool: typeof TOOLS[0]): SeoData {
  if (PRESERVED_CUSTOM_SEO[tool.id]) {
    const preserved = PRESERVED_CUSTOM_SEO[tool.id];
    return {
      ...preserved,
      seoTitle: limitSeoTitle(preserved.seoTitle || `${tool.name} Online | RevaTools Kit`),
      metaDescription: limitMetaDescription(preserved.metaDescription || tool.description)
    };
  }

  const customSpec = TOOL_SPECS[tool.id];
  if (customSpec) {
    return {
      seoTitle: limitSeoTitle(customSpec.seoTitle),
      metaDescription: limitMetaDescription(tool.description),
      h1Heading: customSpec.h1Heading || tool.name,
      shortIntro: tool.description,
      features: customSpec.keyParameters,
      howToUseSteps: customSpec.workflowSteps,
      benefits: [
        `Purpose-built workflow: ${customSpec.technicalSummary}`,
        `Clear instructions: Follow the steps for ${tool.name} and review the output before using it.`,
        `Practical examples: Use the listed scenarios to decide whether the tool fits your task.`
      ],
      useCases: customSpec.practicalUseCases,
      seoContentMarkdown: `## 1. Overview & Technical Specification: ${tool.name}\n\n${customSpec.technicalSummary}\n\n**Core Technical Standard:** \`${customSpec.formulaOrSpec}\`\n\n---\n\n## 2. Key Capabilities & Parameters\n\n${customSpec.keyParameters.map(p => `- **${p.split(":")[0]}:**${p.includes(":") ? p.slice(p.indexOf(":") + 1) : p}`).join("\n")}\n\n---\n\n## 3. Step-by-Step Usage Guide\n\n${customSpec.workflowSteps.map((s, idx) => `${idx + 1}. ${s}`).join("\n")}\n\n---\n\n## 4. Practical Industry Use Cases\n\n${customSpec.practicalUseCases.map(u => `- ${u}`).join("\n")}`,
      faqs: customSpec.specificFaqs
    };
  }

  // Preserve carefully written profiles. Regenerate profiles that still contain
  // repeated category boilerplate so each page explains its actual task.
  const existingSeo = COMBINED_SEO_DATA[tool.id];
  if (existingSeo && !hasRepeatedBoilerplate(existingSeo)) {
    const existingDescription = existingSeo.metaDescription || tool.description;
    const safeMetaDescription = existingDescription.length <= 155
      ? existingDescription
      : `${existingDescription.slice(0, 154).replace(/\s+\S*$/, "").replace(/[.,;: ]+$/, "")}…`;
    return { ...existingSeo, seoTitle: limitSeoTitle(existingSeo.seoTitle || `${tool.name} Online | RevaTools Kit`), metaDescription: safeMetaDescription };
  }

  const name = tool.name;
  const desc = tool.description.trim().replace(/\s+/g, " ");
  const sentences = desc.split(/(?<=[.!?])\s+/).filter(Boolean);
  const firstSentence = sentences[0] || desc;
  const metaDescription = desc.length <= 155
    ? desc
    : `${desc.slice(0, 154).replace(/\s+\S*$/, "").replace(/[.,;: ]+$/, "")}…`;

  const workflowByCategory: Record<string, string[]> = {
    calculators: [
      `Enter the values requested by ${name}, using the units shown beside each field.`,
      "Check the rate, time period, and other assumptions before calculating.",
      "Review the main result together with any breakdown or comparison displayed.",
      "Change one input at a time to compare scenarios and note the assumptions used."
    ],
    converter: [
      `Paste or upload the source data accepted by ${name}.`,
      "Choose the source and target formats or conversion options shown in the interface.",
      "Run the conversion and inspect the output for missing fields, changed values, or formatting issues.",
      "Copy or download the result, then test it in the application that will use it."
    ],
    developer: [
      `Paste the code, token, query, or structured value into the ${name} input area.`,
      "Select the formatting, validation, encoding, or inspection options relevant to the task.",
      "Run the operation and review the output or any reported errors.",
      "Copy the result and test it in the target runtime or development environment."
    ],
    image: [
      `Choose a supported source image in ${name}.`,
      "Set the dimensions, file format, quality, or visual options available in the tool.",
      "Preview the result and compare its appearance and dimensions with the original.",
      "Download the processed file and keep the original if you may need to edit it again."
    ],
    pdf: [
      `Select the PDF or supported source file required by ${name}.`,
      "Set the page range, order, compression, protection, or output options shown.",
      "Run the PDF operation and review the processing result.",
      "Download the file and open it in a PDF reader to confirm its pages and content."
    ],
    seo: [
      `Enter the page URL or SEO information requested by ${name}.`,
      "Set the metadata, language, crawler, or output options that apply to the page.",
      "Generate or analyze the result and check each URL and field.",
      "Validate the result against the live page before publishing changes."
    ],
    social: [
      `Enter the text, profile details, or link information requested by ${name}.`,
      "Choose the platform and formatting options that match where the result will appear.",
      "Preview the generated content and check links, characters, and line breaks.",
      "Copy the result and test it in the target social platform before sharing."
    ],
    text: [
      `Paste the text you want to process with ${name}.`,
      "Choose the text transformation or formatting option shown in the tool.",
      "Compare the result with the original to confirm the intended change.",
      "Copy or download the processed text using the output controls."
    ],
    design: [
      `Open ${name} and set the starting values or design properties.`,
      "Adjust the available colors, dimensions, layout, or style settings.",
      "Preview the result and refine the controls until it matches your design.",
      "Copy the generated code or export the asset using the available options."
    ]
  };

  const inputGuidance: Record<string, string> = {
    calculators: "Enter the values and units requested by the calculator. Results depend on the rates, dates, and assumptions you provide.",
    converter: "Use a source text, data structure, or file format accepted by the input control, then select a supported output format.",
    developer: "Provide the code, token, query, or structured data requested by the tool. Use test values when inspecting sensitive credentials.",
    image: "Choose an image format accepted by the file picker and check the size and output settings shown in the tool.",
    pdf: "Choose a supported PDF or source file and review any page-range or file-size requirements shown in the interface.",
    seo: "Provide the exact page URL or metadata fields you want to generate or inspect.",
    social: "Enter the text, profile details, or destination URL required by the selected social workflow.",
    text: "Paste the text you want to transform and select the operation shown in the tool.",
    design: "Set the colors, dimensions, text, or style values requested by the design controls."
  };

  const qualityChecks: Record<string, string> = {
    calculators: "Check the units, rates, dates, and assumptions. The result is an estimate based on the values entered.",
    converter: "Check the output structure, encoding, empty values, and formatting before importing it into another application.",
    developer: "Review the output and test it in the target language, runtime, or API before using it in production.",
    image: "Check the exported image dimensions, format, transparency, and visual quality before replacing the original.",
    pdf: "Open the exported PDF and confirm that the expected pages, order, and readable content are present.",
    seo: "Check canonical URLs, language codes, metadata values, and the live page response before publishing.",
    social: "Check that the text, URL, and formatting display correctly on the target platform.",
    text: "Compare the processed text with the source to make sure no required words, spacing, or line breaks were lost.",
    design: "Preview the result in the target browser or design environment and verify the exported values."
  };

  const benefitByCategory: Record<string, string[]> = {
    calculators: [
      "Compare scenarios by changing one assumption at a time.",
      "See the main result and supporting breakdown before making a decision.",
      "Keep the input values alongside the result so the estimate can be checked later."
    ],
    converter: [
      "Move supported data between formats without retyping each value.",
      "Inspect the converted structure before importing it into another tool.",
      "Keep the source file unchanged while checking the exported result."
    ],
    developer: [
      "Inspect or transform code and structured data during debugging and development.",
      "Catch formatting or input errors before using the output in a project.",
      "Copy a clean result into the editor, API client, or application you are working with."
    ],
    image: [
      "Prepare image assets for websites, documents, presentations, and social posts.",
      "Compare the result with the original before exporting.",
      "Keep the source image available for later edits."
    ],
    pdf: [
      "Complete common document tasks without repeating manual page operations.",
      "Review the output before sharing or submitting a document.",
      "Keep the source PDF available if you need to change the settings."
    ],
    seo: [
      "Prepare or inspect search-related metadata before a site release.",
      "Check URL and language signals in one focused workflow.",
      "Review generated values before adding them to a live website."
    ],
    social: [
      "Prepare links and text for a specific social platform.",
      "Review the final formatting before publishing or sharing.",
      "Reuse generated content without repeatedly entering the same details."
    ],
    text: [
      "Complete common text cleanup and transformation tasks in a few steps.",
      "Compare the processed text with the source before copying it.",
      "Reuse the result in documents, messages, code, or content workflows."
    ],
    design: [
      "Prototype visual styles and adjust values interactively.",
      "Preview the result before exporting it.",
      "Reuse generated CSS, SVG, or design values in a project."
    ]
  };

  const categoryUseCases: Record<string, string[]> = {
    calculators: [
      `Estimating values with ${name} before comparing costs, time periods, or possible scenarios.`,
      "Checking how a change in one input affects the final result.",
      "Recording a calculation with its assumptions for later review."
    ],
    converter: [
      `Preparing data with ${name} for import into a spreadsheet, website, or application.`,
      "Moving sample data between formats during development or content preparation.",
      "Checking a converted file before sharing it with another person or system."
    ],
    developer: [
      `Using ${name} while debugging code, inspecting structured data, or preparing an API workflow.`,
      "Checking a test value before adding it to a development project.",
      "Preparing formatted output for documentation, code review, or integration testing."
    ],
    image: [
      `Preparing image files with ${name} for a website, document, presentation, or social post.`,
      "Checking image size and appearance before uploading an asset.",
      "Creating an alternate image version while retaining the original."
    ],
    pdf: [
      `Preparing a PDF with ${name} before sharing, archiving, or submitting a document.`,
      "Making a document easier to distribute or review.",
      "Checking the final page order and content after processing."
    ],
    seo: [
      `Using ${name} to prepare or inspect website search metadata before deployment.`,
      "Checking URL and language information across important pages.",
      "Reviewing generated crawler or metadata files before publishing."
    ],
    social: [
      `Preparing profile text, campaign links, or shareable content with ${name}.`,
      "Checking the final content before adding it to a social profile or post.",
      "Creating consistent links or text for a marketing workflow."
    ],
    text: [
      `Using ${name} to clean or transform text for writing, editing, or documentation.`,
      "Preparing text for a form, message, website, or code editor.",
      "Checking the transformed text before reusing it."
    ],
    design: [
      `Creating reusable visual or CSS assets with ${name} for a website or interface.`,
      "Testing color, spacing, or layout choices before implementation.",
      "Exporting design values for reuse in a project."
    ]
  };

  const steps = workflowByCategory[tool.category] || [
    `Open ${name} and provide the input requested by the tool.`,
    "Review the available settings and choose the options that fit the task.",
    "Run the operation and inspect the complete result before using it.",
    "Copy or export the output with the controls shown on the page."
  ];
  const qualityCheck = qualityChecks[tool.category] || "Review the result against the source input and the requirements of the destination where it will be used.";
  const features = [
    `Core task: ${firstSentence}`,
    inputGuidance[tool.category] || `Input: Provide the value or file type requested by ${name}.`,
    qualityCheck
  ];
  const benefits = benefitByCategory[tool.category] || [
    `Use ${name} to complete the task described without repeating the same manual steps.`,
    "Review the result before using it in another workflow.",
    "Keep the original input available if you need to compare or repeat the operation."
  ];
  const useCases = categoryUseCases[tool.category] || [
    `Using ${name} to complete the task described in its tool page.`,
    "Preparing a result for a related work or content workflow.",
    "Checking the output before sharing, publishing, or importing it."
  ];
  const faqs = [
    { question: `What does ${name} do?`, answer: desc },
    { question: `What input does ${name} accept?`, answer: inputGuidance[tool.category] || "Use the input type and format requested by the fields shown in the tool." },
    { question: "What should I check before using the result?", answer: qualityCheck }
  ];

  const seoContentMarkdown = [
    `## What ${name} does\n\n${desc}`,
    `## Key capabilities\n\n${features.map((feature) => `- ${feature}`).join("\n")}`,
    `## How to use ${name}\n\n${steps.map((step, index) => `${index + 1}. ${step}`).join("\n")}`,
    `## Common use cases\n\n${useCases.map((useCase) => `- ${useCase}`).join("\n")}`,
    `## Before using the result\n\n${qualityCheck}`
  ].join("\n\n---\n\n");

  return {
    seoTitle: limitSeoTitle(`${name} Online | RevaTools Kit`),
    metaDescription,
    h1Heading: name,
    shortIntro: desc,
    features,
    howToUseSteps: steps,
    benefits,
    useCases,
    seoContentMarkdown,
    faqs
  };
}

// Build complete SEO map for all tools in TOOLS
const fullSeoMap: Record<string, SeoData> = {};
for (const tool of TOOLS) {
  fullSeoMap[tool.id] = buildRichToolSeo(tool);
}

// Group by category and write modular category files in src/data/seo/
const toolCategoryMap = new Map<string, string>();
TOOLS.forEach(tool => {
  toolCategoryMap.set(tool.id, tool.category);
});

const seoDir = path.resolve(process.cwd(), "src/data/seo");
if (!fs.existsSync(seoDir)) {
  fs.mkdirSync(seoDir, { recursive: true });
}

const categoryBuckets: Record<string, Record<string, SeoData>> = {};
for (const [toolId, seoItem] of Object.entries(fullSeoMap)) {
  const cat = toolCategoryMap.get(toolId) || "other";
  if (!categoryBuckets[cat]) {
    categoryBuckets[cat] = {};
  }
  categoryBuckets[cat][toolId] = seoItem;
}

for (const [catName, bucket] of Object.entries(categoryBuckets)) {
  const varName = `${catName.toUpperCase().replace(/-/g, "_")}_SEO`;
  const filePath = path.join(seoDir, `${catName}.ts`);
  const fileContent = `import { SeoData } from "../../types";\n\nexport const ${varName}: Record<string, SeoData> = ${JSON.stringify(bucket, null, 2)};\n`;
  fs.writeFileSync(filePath, fileContent, "utf8");
  console.log(`Updated ${filePath} with ${Object.keys(bucket).length} unique tool SEO profiles.`);
}
