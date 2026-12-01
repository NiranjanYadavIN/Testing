import { ToolItem } from "./types";

export const CATEGORIES = [
  {
    "id": "all",
    "name": "All Tools",
    "count": 130
  },
  {
    "id": "pdf",
    "name": "PDF Utilities",
    "count": 7
  },
  {
    "id": "social",
    "name": "Social Media & Marketing",
    "count": 8
  },
  {
    "id": "text",
    "name": "Text Tools",
    "count": 12
  },
  {
    "id": "developer",
    "name": "Developer Utils",
    "count": 24
  },
  {
    "id": "design",
    "name": "Design & Media",
    "count": 23
  },
  {
    "id": "calculators",
    "name": "Calculators",
    "count": 25
  },
  {
    "id": "converter",
    "name": "Converters",
    "count": 16
  },
  {
    "id": "image",
    "name": "Image Utilities",
    "count": 7
  },
  {
    "id": "seo",
    "name": "SEO Tools",
    "count": 8
  }
];

export const TOOLS: ToolItem[] = [
  {
    "id": "html-to-pdf",
    "name": "HTML to PDF Converter",
    "slug": "html-to-pdf",
    "category": "developer",
    "description": "Convert raw HTML code strings, CSS documents, or styled web pages into polished, ready-to-print PDF files completely client-side. Adjust paper format sizing (A4, Letter, Legal, A3), orientation profiles, and exact edge margins with real-time visual sandbox previews.",
    "icon": "file-code"
  },
  {
    "id": "json-formatter",
    "name": "JSON Formatter & Beautifier",
    "slug": "json-formatter-beautifier",
    "category": "developer",
    "description": "Format, beautify, inspect, and minify your JSON data instantly. Complete with syntax validation, deep key counts, offline-first reliability, and interactive Tree-View structures.",
    "icon": "code"
  },
  {
    "id": "json-validator",
    "name": "JSON Validator & Schema Linter",
    "slug": "json-validator-schema",
    "category": "developer",
    "description": "Validate and lint your JSON data against RFC standards, check syntax integrity, or execute strict draft JSON Schema assertions in real-time.",
    "icon": "file-check"
  },
  {
    "id": "html-formatter",
    "name": "HTML Minifier & Beautifier",
    "slug": "html-formatter-beautifier",
    "category": "developer",
    "description": "Format, beautify, and minify your HTML markup instantly in your browser sandbox. Repair layout indentation, normalize elements tagging, and shrink source files to accelerate loading speeds safely.",
    "icon": "code"
  },
  {
    "id": "css-formatter",
    "name": "CSS Minifier & Beautifier",
    "slug": "css-formatter-beautifier",
    "category": "developer",
    "description": "Format, beautify, and compress your CSS stylesheets in real-time. Instantly repair alignment structures, clear comments, compress rule blocks, and speed up website rendering securely.",
    "icon": "sliders"
  },
  {
    "id": "js-minifier",
    "name": "JavaScript Minifier & Beautifier",
    "slug": "javascript-minifier",
    "category": "developer",
    "description": "Minify, compress, or beautify your JavaScript code in real-time. Safely strip comment strings, clear spacing buffers, normalize lines, and download compiled high-speed scripts securely.",
    "icon": "refresh-cw"
  },
  {
    "id": "base64-encoder",
    "name": "Base64 Encoder Online",
    "slug": "base64-encoder",
    "category": "converter",
    "description": "Convert UTF-8 or ASCII plain text strings securely into Base64 format. Options for URL-safe outputs and custom padding omission, running entirely client-side with zero remote server interactions.",
    "icon": "binary"
  },
  {
    "id": "base64-decoder",
    "name": "Base64 Decoder Online",
    "slug": "base64-decoder",
    "category": "converter",
    "description": "Decode Base64 encoded strings back to plain text, ASCII, or UTF-8 in real-time. Detect malformed characters, repair missing padding limits, and inspect results securely in your browser.",
    "icon": "refresh-cw"
  },
  {
    "id": "url-encoder-decoder",
    "name": "URL Encoder / Decoder",
    "slug": "url-encoder-decoder",
    "category": "converter",
    "description": "Encode or decode Uniform Resource Identifier (URI) characters instantly. Perfectly parse query parameters, escape special characters, decode tracked links, and sanitize routing web paths privately offline.",
    "icon": "refresh-cw"
  },
  {
    "id": "md5-generator",
    "name": "MD5 Hash Generator",
    "slug": "md5-generator",
    "category": "converter",
    "description": "Generate highly secure, industry-standard 128-bit MD5 cryptographic hash signatures instantly. Convert plain text password strings, file records, database keys, or telemetry values offline with zero remote server calls.",
    "icon": "hash"
  },
  {
    "id": "sha-generator",
    "name": "SHA-1 / SHA-256 Generator",
    "slug": "sha-generator",
    "category": "converter",
    "description": "Generate cryptographically secure SHA-1 and SHA-256 signature hashes instantly. Leverage modern native browser Web Crypto APIs to compile text values, security keys, or digital fingerprints securely and 100% offline.",
    "icon": "shield-check"
  },
  {
    "id": "uuid-generator",
    "name": "UUID / GUID Generator",
    "slug": "uuid-generator",
    "category": "developer",
    "description": "Generate secure, RFC-compliant Version 4 UUIDs or GUIDs instantly. Support for bulk generation up to 500 records with customizable options for bracket additions, dashes, and casing layouts offline.",
    "icon": "sliders"
  },
  {
    "id": "gradient-generator",
    "name": "CSS Gradient Code Generator",
    "slug": "gradient-generator",
    "category": "design",
    "description": "Create gorgeous CSS gradients visually. Interactively configure linear or radial color stops, adjust angles, select custom offsets, and export clean, production-ready CSS background styles instantly.",
    "icon": "paintbrush"
  },
  {
    "id": "color-converter",
    "name": "Hex / RGB Color Converter",
    "slug": "color-converter",
    "category": "converter",
    "description": "Convert colors instantly between hexadecimal code formats and component RGB parameters. Features dynamic, bi-directional state synchronization, a live visual color picker, and offline compatibility.",
    "icon": "paintbrush"
  },
  {
    "id": "age-calculator",
    "name": "Exact Age Calculator",
    "slug": "age-calculator",
    "category": "calculators",
    "description": "Calculate your exact age in years, months, days, minutes, and seconds online instantly. Discover calendar milestones, upcoming birthday countdowns, and leap year allocations 100% privately.",
    "icon": "calculator"
  },
  {
    "id": "bmi-calculator",
    "name": "BMI Calculator",
    "slug": "bmi-calculator",
    "category": "calculators",
    "description": "Calculate Body Mass Index (BMI) precisely using standard metric or US imperial systems. View health classifications, ideal body weight targets, and health indices instantly and privately.",
    "icon": "activity"
  },
  {
    "id": "emi-calculator",
    "name": "EMI Calculator",
    "slug": "emi-calculator",
    "category": "calculators",
    "description": "Calculate monthly EMI loan payments, total payable finance charges, and Principal ratios instantly. View comprehensive interest splits, amortization trends, and total finance costs privately.",
    "icon": "trending-up"
  },
  {
    "id": "sip-calculator",
    "name": "SIP Calculator",
    "slug": "sip-calculator",
    "category": "calculators",
    "description": "Determine future valuation, invested cash capital totals, and projected compound interest of Systematic Investment Plans (SIP) instantly.",
    "icon": "percent"
  },
  {
    "id": "percentage-calculator",
    "name": "Percentage Calculator",
    "slug": "percentage-calculator",
    "category": "calculators",
    "description": "Solve standard percentage calculations, relative portion allocations, percentage increases or decreases, and dynamic ratio changes instantly.",
    "icon": "percent"
  },
  {
    "id": "discount-calculator",
    "name": "Discount Calculator",
    "slug": "discount-calculator",
    "category": "calculators",
    "description": "Calculate net savings values, absolute cash markdown ratios, and final post-tax bills accurately in one click. Perfect for checking sale prices, local sales taxes, and total cash savings.",
    "icon": "tag"
  },
  {
    "id": "gst-calculator",
    "name": "GST Calculator",
    "slug": "gst-calculator",
    "category": "calculators",
    "description": "Calculate inclusive or exclusive Goods and Services Tax (GST) allocations with standard split CGST and SGST ratios.",
    "icon": "percent"
  },
  {
    "id": "margin-markup-calculator",
    "name": "Margin & Markup Calculator",
    "slug": "margin-markup-calculator",
    "category": "calculators",
    "description": "Determine gross profit margins, markup ratios, selling price markdowns, and raw profit margins dynamically.",
    "icon": "percent"
  },
  {
    "id": "date-difference-calculator",
    "name": "Date Difference Calculator",
    "slug": "date-difference-calculator",
    "category": "calculators",
    "description": "Determine total calendar days, elapsed business weeks, hours, and chronological age spans between target dates instantly.",
    "icon": "calendar"
  },
  {
    "id": "cgpa-calculator",
    "name": "CGPA to Percentage Converter",
    "slug": "cgpa-calculator",
    "category": "calculators",
    "description": "Convert academic cumulative grade point averages (CGPA) directly into percentage percentages with official class grades.",
    "icon": "graduation-cap"
  },
  {
    "id": "instagram-font-generator",
    "name": "Instagram Stylish Font Generator",
    "slug": "instagram-font-generator",
    "category": "social",
    "description": "Convert plain text into catchy stylish Unicode fonts. Perfect for bios, captions, subheadings, and messaging on Instagram, WhatsApp, TikTok, and Twitter/X.",
    "icon": "paintbrush"
  },
  {
    "id": "whatsapp-link-generator",
    "name": "WhatsApp Direct Link Generator",
    "slug": "whatsapp-link-generator",
    "category": "social",
    "description": "Generate instant WhatsApp wa.me links with custom pre-filled messages. Let users chat with you in one click without saving numbers.",
    "icon": "share-2"
  },
  {
    "id": "youtube-timestamp",
    "name": "YouTube Timestamp Link Generator",
    "slug": "youtube-timestamp",
    "category": "social",
    "description": "Generate custom YouTube links integrated with exact starting timestamps. Help your audience jump straight to the best parts of any video.",
    "icon": "calendar"
  },
  {
    "id": "tweet-maker",
    "name": "X / Twitter Post Maker",
    "slug": "tweet-maker",
    "category": "social",
    "description": "Design and download high-resolution Twitter / X style post mockups and fake tweet graphics instantly. Perfect for marketing, prototyping, and presentations.",
    "icon": "sliders"
  },
  {
    "id": "utm-builder",
    "name": "UTM Campaign Link Builder",
    "slug": "utm-builder",
    "category": "social",
    "description": "Build standard analytics tracking links with custom UTM tags. Track marketing campaign sources, mediums, and content coordinates privately.",
    "icon": "trending-up"
  },
  {
    "id": "svg-optimizer",
    "name": "SVG Optimizer",
    "slug": "svg-optimizer",
    "category": "design",
    "description": "Minify or optimize raw SVG code dynamically. Strip redundant attributes, editor comments, XML namespaces, and adjust decimal precision offsets.",
    "icon": "sliders"
  },
  {
    "id": "svg-viewer",
    "name": "SVG Viewer",
    "slug": "svg-viewer",
    "category": "design",
    "description": "Preview your raw SVG code on specialized checkerboard canvases. Adjust active scales from 10% to 500% zoom.",
    "icon": "eye"
  },
  {
    "id": "svg-path-viewer",
    "name": "SVG Path Viewer & Layer Tracer",
    "slug": "svg-path-viewer",
    "category": "design",
    "description": "Scan SVG files, list individual path nodes, isolate coordinate coordinates, and copy layer curves in high-contrast neon highlights.",
    "icon": "layers"
  },
  {
    "id": "svg-color-editor",
    "name": "SVG Color Editor",
    "slug": "svg-color-editor",
    "category": "design",
    "description": "Extract stroke/fill elements and remap colors in real time with high-contrast palette pickers and visual filters.",
    "icon": "palette"
  },
  {
    "id": "svg-sprite-generator",
    "name": "SVG Sprite Generator",
    "slug": "svg-sprite-generator",
    "category": "design",
    "description": "Bundle multiple independent SVG icons into a single Symbol sprite sheet. Drastically reduce HTTP image request loads.",
    "icon": "file-code"
  },
  {
    "id": "svg-to-data-uri",
    "name": "SVG to Data URI",
    "slug": "svg-to-data-uri",
    "category": "converter",
    "description": "Convert raw SVG vectors into Base64, optimized UTF-8, CSS background rules, or React JSX component structures.",
    "icon": "code"
  },
  {
    "id": "data-uri-to-svg",
    "name": "Data URI to SVG",
    "slug": "data-uri-to-svg",
    "category": "converter",
    "description": "Decode Base64 strings, URL-encoded variables, CSS backgrounds, or URIs back into clean, readable SVG XML markup.",
    "icon": "refresh-cw"
  },
  {
    "id": "svg-dimension-extractor",
    "name": "SVG Dimension Extractor",
    "slug": "svg-dimension-extractor",
    "category": "design",
    "description": "Audit viewBox geometry, fix static pixel measurements, and generate responsive boundary coordinates.",
    "icon": "maximize-2"
  },
  {
    "id": "svg-metadata-viewer",
    "name": "SVG Metadata Viewer",
    "slug": "svg-metadata-viewer",
    "category": "design",
    "description": "Audit nested tag layers and inject SEO-optimized Title and Description metadata nodes inside your SVG code.",
    "icon": "search"
  },
  {
    "id": "image-compressor",
    "name": "Image Compressor",
    "slug": "image-compressor",
    "category": "design",
    "description": "Compress JPEG, PNG, or WebP images instantly. Reduce file sizes up to 90% while keeping high-resolution visual quality.",
    "icon": "sliders"
  },
  {
    "id": "image-metadata-viewer",
    "name": "Image Metadata Viewer",
    "slug": "image-metadata-viewer",
    "category": "design",
    "description": "Inspect nested image descriptors, dimensions, aspect ratios, RGB colors spectrums, and format parameters offline.",
    "icon": "info"
  },
  {
    "id": "exif-remover",
    "name": "EXIF Data Remover",
    "slug": "exif-data-remover",
    "category": "design",
    "description": "Strip sensitive metadata, GPS tracking co-ordinates, camera serials, and device information from images to guard absolute privacy.",
    "icon": "shield-alert"
  },
  {
    "id": "webp-converter",
    "name": "WebP Converter",
    "slug": "webp-converter",
    "category": "converter",
    "description": "Convert JPEGs, PNGs, and GIFs into Google's modern WebP format. Tweak visual compression sliders for fast page weight savings.",
    "icon": "zap"
  },
  {
    "id": "image-cropper",
    "name": "Image Cropper",
    "slug": "image-cropper",
    "category": "design",
    "description": "Crop and adjust visual dimensions with aspect ratio locks (1:1, 16:9, 4:3, 9:16) and direct coordinate presets.",
    "icon": "crop"
  },
  {
    "id": "color-contrast-checker",
    "name": "Color Contrast Checker",
    "slug": "color-contrast-checker",
    "category": "developer",
    "description": "Check WCAG 2.1 color contrast ratios in real time. Validate AA/AAA alignment for small and large typography sizes.",
    "icon": "eye"
  },
  {
    "id": "color-palette-generator",
    "name": "Color Palette Generator",
    "slug": "color-palette-generator",
    "category": "design",
    "description": "Build cohesive color schemes using design harmony algorithms or extract tone spectrums from uploaded graphics.",
    "icon": "sparkles"
  },
  {
    "id": "csv-to-json",
    "name": "CSV to JSON Converter",
    "slug": "csv-to-json",
    "category": "converter",
    "description": "Convert CSV rows into JSON objects using the first row as column headers, with structured output for data exchange and development.",
    "icon": "file-code"
  },
  {
    "id": "json-to-csv",
    "name": "JSON to CSV Converter",
    "slug": "json-to-csv",
    "category": "converter",
    "description": "Instantly translate nested JSON document trees into structured comma-separated spreadsheet rows offline.",
    "icon": "database"
  },
  {
    "id": "csv-column-extractor",
    "name": "CSV Column Extractor",
    "slug": "csv-column-extractor",
    "category": "developer",
    "description": "Prune heavy Excel sheets instantly by picking and extracting only specific columns with interactive checkbox selects.",
    "icon": "columns"
  },
  {
    "id": "markdown-previewer",
    "name": "Markdown Previewer",
    "slug": "markdown-previewer",
    "category": "text",
    "description": "Write and inspect rich markdown formatting with beautiful split-screen side-by-side live rendered previews.",
    "icon": "book-open"
  },
  {
    "id": "markdown-to-html",
    "name": "Markdown to HTML Converter",
    "slug": "markdown-to-html",
    "category": "converter",
    "description": "Convert Markdown source into HTML markup for websites and documentation, with output you can review before publishing.",
    "icon": "code"
  },
  {
    "id": "html-to-markdown",
    "name": "HTML to Markdown Converter",
    "slug": "html-to-markdown",
    "category": "converter",
    "description": "Extract clean, readable, tag-free markdown parameters from website blocks on-the-fly offline.",
    "icon": "file"
  },
  {
    "id": "css-clamp-calculator",
    "name": "CSS Clamp Calculator",
    "slug": "css-clamp-calculator",
    "category": "developer",
    "description": "Calculate fluid typography, responsive modular scales, and dynamic spacing setups using mathematical CSS clamp() bounds.",
    "icon": "sliders"
  },
  {
    "id": "opengraph-preview",
    "name": "Open Graph Preview Tool",
    "slug": "opengraph-preview",
    "category": "social",
    "description": "Generate and preview visual card mockups for Google, Facebook, Twitter, and LinkedIn on-the-fly.",
    "icon": "share-2"
  },
  {
    "id": "glassmorphism-generator",
    "name": "Glassmorphism Generator",
    "slug": "glassmorphism-generator",
    "category": "design",
    "description": "Design frosted-glass containers using backdrop-filters. Set color overlays, blur amounts, and borders to copy raw CSS and Tailwind classes.",
    "icon": "sparkles"
  },
  {
    "id": "neumorphism-generator",
    "name": "Neumorphism Generator",
    "slug": "neumorphism-generator",
    "category": "design",
    "description": "Design soft 3D-extruded neumorphic objects. Tweak shadows angle, distance, blur, and surface forms to generate realistic molded cards.",
    "icon": "sliders"
  },
  {
    "id": "css-grid-playground",
    "name": "CSS Grid Playground",
    "slug": "css-grid-playground",
    "category": "developer",
    "description": "Build and preview responsive CSS Grid structures. Flex rows and columns, configure gaps, add elements, and tweak individual card spans.",
    "icon": "grid"
  },
  {
    "id": "flexbox-playground",
    "name": "CSS Flexbox Playground",
    "slug": "flexbox-playground",
    "category": "developer",
    "description": "Visualize and master CSS Flexbox properties. Tweak flex wrap, justify-content, items alignment, and edit individual grow/shrink ratios.",
    "icon": "layout"
  },
  {
    "id": "css-gradient-generator",
    "name": "CSS Gradient Generator",
    "slug": "css-gradient-generator",
    "category": "design",
    "description": "Generate beautiful custom gradients. Supports linear, radial, and conic types, multiple movable color stops, and export to CSS, Tailwind, or SVG.",
    "icon": "palette"
  },
  {
    "id": "box-shadow-generator",
    "name": "Box Shadow Generator",
    "slug": "box-shadow-generator",
    "category": "design",
    "description": "Generate deep photorealistic box shadows. Stack multiple ambient shadow layers to export standard standards-compliant CSS rules.",
    "icon": "layers"
  },
  {
    "id": "word-character-counter",
    "name": "Word & Character Counter",
    "slug": "word-character-counter",
    "category": "text",
    "description": "Analyze key readability metrics of your text. Count characters, words, sentences, spaces, and paragraphs, and estimate reading/speaking times.",
    "icon": "file-text"
  },
  {
    "id": "case-converter",
    "name": "Case Converter",
    "slug": "case-converter",
    "category": "text",
    "description": "Convert string casings to UPPERCASE, lowercase, Title Case, camelCase, kebab-case, snake_case, and Sentence case instantly.",
    "icon": "paintbrush"
  },
  {
    "id": "find-replace",
    "name": "Find & Replace Text Tool",
    "slug": "find-replace",
    "category": "text",
    "description": "Search for specific terms inside your text and replace them instantly. Supports precise case matching and occurrence tracking.",
    "icon": "search"
  },
  {
    "id": "reverse-text",
    "name": "Reverse Text Generator",
    "slug": "reverse-text",
    "category": "text",
    "description": "Reverse text characters, words ordering, or flip words upside down. Features four dynamic reverse orientations.",
    "icon": "refresh-cw"
  },
  {
    "id": "text-to-file",
    "name": "Text File Creator",
    "slug": "text-to-file",
    "category": "text",
    "description": "Create, edit, and download plain text (.txt) files directly in your browser with real-time statistics, timestamp insert, and draft auto-save.",
    "icon": "file-text"
  },
  {
    "id": "text-to-binary",
    "name": "Text to Binary Converter",
    "slug": "text-to-binary",
    "category": "text",
    "description": "Convert printable text letters and characters into standard 8-bit binary code strings automatically.",
    "icon": "binary"
  },
  {
    "id": "binary-to-text",
    "name": "Binary to Text Converter",
    "slug": "binary-to-text",
    "category": "text",
    "description": "Translate binary code (0s and 1s) back into clean human-readable text. Detects multiple delimiter formats.",
    "icon": "layers"
  },
  {
    "id": "morse-translator",
    "name": "Morse Code Translator",
    "slug": "morse-translator",
    "category": "text",
    "description": "Translate text to Morse code and decode Morse code back to text instantly. Includes an interactive visual alphabet chart.",
    "icon": "radio"
  },
  {
    "id": "zalgo-generator",
    "name": "Zalgo Text Generator",
    "slug": "zalgo-generator",
    "category": "text",
    "description": "Generate glitchy Zalgo text. Adjust corruption levels and choose upward, middle, or downward directions.",
    "icon": "zap"
  },
  {
    "id": "pdf-merger",
    "name": "PDF Merger",
    "slug": "pdf-merger",
    "category": "pdf",
    "description": "Merge multiple PDF documents together inside your browser securely. Rearrange, reorder, and compile them into a single high-quality PDF file.",
    "icon": "layers"
  },
  {
    "id": "pdf-splitter",
    "name": "PDF Splitter",
    "slug": "pdf-splitter",
    "category": "pdf",
    "description": "Split selected pages from a PDF file into separate PDF documents. Download split pages or splits in bulk securely without uploading files.",
    "icon": "scissors"
  },
  {
    "id": "pdf-compressor",
    "name": "PDF Compressor",
    "slug": "pdf-compressor",
    "category": "pdf",
    "description": "Losslessly optimizes PDF streams and object structures in your browser with qpdf WebAssembly. It does not downsample images, and some PDFs may not shrink.",
    "icon": "minimize-2"
  },
  {
    "id": "pdf-unlock-tool",
    "name": "PDF Unlock Tool",
    "slug": "pdf-unlock-tool",
    "category": "pdf",
    "description": "Remove PDF encryption in your browser with the correct password. The tool verifies the output; it cannot recover or bypass unknown passwords.",
    "icon": "unlock"
  },
  {
    "id": "pdf-password-protector",
    "name": "PDF Password Protector",
    "slug": "pdf-password-protector",
    "category": "pdf",
    "description": "Protect PDF files in your browser with AES-256 encryption, a user password, and an optional owner password. Passwords must be at least 8 characters.",
    "icon": "lock"
  },
  {
    "id": "pdf-page-extractor",
    "name": "PDF Page Extractor",
    "slug": "pdf-page-extractor",
    "category": "pdf",
    "description": "Extract precise pages or customized intervals from any uploaded PDF and download them as a brand new compiled PDF instantly.",
    "icon": "file-text"
  },
  {
    "id": "image-to-pdf",
    "name": "Image to PDF Converter",
    "slug": "image-to-pdf",
    "category": "pdf",
    "description": "Convert multiple image files like JPEG, PNG, or WebP into a clean, unified PDF format. Adapt scales, margins, page orientations, and gaps.",
    "icon": "image"
  },
  {
    "id": "jpg-to-png",
    "name": "JPG to PNG Converter",
    "slug": "jpg-to-png",
    "category": "image",
    "description": "Convert JPG and JPEG images into lossless, high-quality PNG formats. Customize dimensions, downscale proportions, maintain aspect ratios, and download your processed graphics fully offline.",
    "icon": "image"
  },
  {
    "id": "png-to-jpg",
    "name": "PNG to JPG Converter",
    "slug": "png-to-jpg",
    "category": "image",
    "description": "Convert transparent or solid PNG files into standard JPG / JPEG format. Choose compression quality values, solid background colors to flatten transparency, layout rescales, and download offline.",
    "icon": "image"
  },
  {
    "id": "image-resizer",
    "name": "Image Resizer",
    "slug": "image-resizer",
    "category": "image",
    "description": "Resize and scale your images by pixel dimensions or percentages with options to lock aspect ratios, change output formats, and apply quality compression.",
    "icon": "image"
  },
  {
    "id": "image-watermark",
    "name": "Image Watermark Tool",
    "slug": "image-watermark",
    "category": "image",
    "description": "Stamp custom text claims or transparent logo images over your design creations dynamically. Adapt colors, opacity levels, rotation angles, and layout tiled grids.",
    "icon": "image"
  },
  {
    "id": "image-converter",
    "name": "Image Format Converter",
    "slug": "image-converter",
    "category": "image",
    "description": "Convert images between PNG, JPEG, WebP, GIF, BMP, TIFF, and ICO formats instantly.",
    "icon": "image"
  },
  {
    "id": "base64-to-image",
    "name": "Base64 to Image Converter",
    "slug": "base64-to-image",
    "category": "image",
    "description": "Decode Base64 raw strings or data URIs back into downloadable graphic image files.",
    "icon": "image"
  },
  {
    "id": "image-to-base64",
    "name": "Image to Base64 Converter",
    "slug": "image-to-base64",
    "category": "image",
    "description": "Encode local images into plain Base64 strings, CSS background variables, HTML tags, or raw sources.",
    "icon": "image"
  },
  {
    "id": "xml-sitemap",
    "name": "XML Sitemap Generator",
    "slug": "xml-sitemap",
    "category": "seo",
    "description": "Generate standard-compliant XML sitemaps containing optional modification dates, priorities, and frequency directives for search engine crawlers.",
    "icon": "file-code"
  },
  {
    "id": "robots-txt",
    "name": "Robots.txt Generator",
    "slug": "robots-txt",
    "category": "seo",
    "description": "Create optimized robots.txt crawling instructions for Googlebot, Bingbot, Baiduspider, and standard search agents.",
    "icon": "shield-check"
  },
  {
    "id": "meta-tag",
    "name": "Meta Tag Generator",
    "slug": "meta-tag",
    "category": "seo",
    "description": "Draft fully custom, highly descriptive meta tags, Open Graph parameters, and Twitter cards to improve search visibility and click rates.",
    "icon": "code"
  },
  {
    "id": "meta-analyzer",
    "name": "Meta Tag Analyzer",
    "slug": "meta-analyzer",
    "category": "seo",
    "description": "Examine, parse, and analyze your existing webpage meta parameters to identify crawl blocks, title limits, or description warning errors.",
    "icon": "eye"
  },
  {
    "id": "keyword-density",
    "name": "Keyword Density Checker",
    "slug": "keyword-density",
    "category": "seo",
    "description": "Analyze your article or webpage draft body texts, extracting primary word frequencies to optimize density keywords easily.",
    "icon": "percent"
  },
  {
    "id": "canonical-generator",
    "name": "Canonical URL Generator",
    "slug": "canonical-generator",
    "category": "seo",
    "description": "Generate an HTML rel=canonical link for a preferred absolute page URL to help consolidate duplicate or alternate URL variants.",
    "icon": "refresh-cw"
  },
  {
    "id": "hreflang-generator",
    "name": "Hreflang Tag Generator",
    "slug": "hreflang-generator",
    "category": "seo",
    "description": "Create standard-compliant multi-directional hreflang attributes for multi-regional websites to target perfect country directories.",
    "icon": "globe"
  },
  {
    "id": "jwt-decoder",
    "name": "JWT Decoder & Inspector",
    "slug": "jwt-decoder",
    "category": "developer",
    "description": "Decode a compact JSON Web Token (JWT) to inspect its Base64URL-encoded header and claims payload. View token structure and standard claims locally; signature verification and decryption are not performed.",
    "icon": "unlock"
  },
  {
    "id": "jwt-generator",
    "name": "JWT Generator & Signer",
    "slug": "jwt-generator",
    "category": "developer",
    "description": "Build, customize, and sign standard-compliant JSON Web Tokens (JWT) inside your browser. Select preferred algorithms, inject claims signatures, and generate secure keys securely.",
    "icon": "lock"
  },
  {
    "id": "regex-tester",
    "name": "Regex Tester & Syntax Debugger",
    "slug": "regex-tester",
    "category": "developer",
    "description": "Write, audit, and analyze regular expressions in real-time. Full of interactive highlights, full match capture group explorers, expression substitution outputs, and syntax-safe linting alerts.",
    "icon": "search"
  },
  {
    "id": "epoch-converter",
    "name": "Unix Timestamp Converter",
    "slug": "epoch-converter",
    "category": "developer",
    "description": "Convert Unix epoch timestamps to human-readable dates and vice versa. Highlights time zones, relative time differences, and supports millisecond precision instantly.",
    "icon": "clock"
  },
  {
    "id": "sql-formatter",
    "name": "SQL Query Formatter",
    "slug": "sql-query-formatter",
    "category": "developer",
    "description": "Beautify, format, and align complex SQL statements in real-time. Supports customizable indent sizing, syntax highlighting, and SQL dialect normalization.",
    "icon": "database"
  },
  {
    "id": "xml-formatter",
    "name": "XML Formatter & Beautifier",
    "slug": "xml-formatter-beautifier",
    "category": "developer",
    "description": "Clean, format, and structure raw XML syntax in real-time. Validate node tag balance, auto-indent hierarchical elements, and download structured configuration outputs.",
    "icon": "file-code"
  },
  {
    "id": "yaml-formatter",
    "name": "YAML Formatter & Validator",
    "slug": "yaml-formatter-validator",
    "category": "developer",
    "description": "Format, validate, and convert YAML documents into structured JSON or clean, standardized nested representations. Inspect indentation levels and syntax warnings instantly.",
    "icon": "sliders"
  },
  {
    "id": "yaml-json-converter",
    "name": "YAML ↔ JSON Converter",
    "slug": "yaml-json-converter",
    "category": "developer",
    "description": "Convert YAML configurations to clean JSON files or compile JSON structures to standard indent-compliant YAML instantly with bidirectional offline-first processing.",
    "icon": "refresh-cw"
  },
  {
    "id": "json-compare",
    "name": "JSON Compare & Diff Tool",
    "slug": "json-compare",
    "category": "developer",
    "description": "Compare two JSON documents side-by-side. Highlight missing keys, structural disparities, and values changes with deep validation and full key analysis.",
    "icon": "columns"
  },
  {
    "id": "diff-checker",
    "name": "Line Diff Checker",
    "slug": "diff-checker",
    "category": "developer",
    "description": "Compare dual code files or text blocks side-by-side. Highlight insertions, deletions, and exact character modifications with custom line-matching indicators.",
    "icon": "split"
  },
  {
    "id": "loan-calculator",
    "name": "Advanced Loan Calculator",
    "slug": "loan-calculator",
    "category": "calculators",
    "description": "Calculate monthly loan EMIs, view detailed principal and interest amortization schedules, and evaluate overall cost distribution with advanced comparison metrics.",
    "icon": "calculator"
  },
  {
    "id": "compound-interest-calculator",
    "name": "Compound Interest Calculator",
    "slug": "compound-interest-calculator",
    "category": "calculators",
    "description": "Evaluate investment growth using compound interest formulas of varying frequencies. Includes regular deposit intervals and visual compounding charts.",
    "icon": "trending-up"
  },
  {
    "id": "currency-converter",
    "name": "Live Currency Converter",
    "slug": "currency-converter",
    "category": "converter",
    "description": "Convert international currencies with updated digital exchange values, historical rate trends mapping, and offline-ready custom sandbox rates preset options.",
    "icon": "refresh-cw"
  },
  {
    "id": "scientific-calculator",
    "name": "Scientific Calculator Pro",
    "slug": "scientific-calculator",
    "category": "calculators",
    "description": "Execute engineering computations including trigonometric functions, logarithms, parenthetical formulas parsing, memory states, and equation history log charts.",
    "icon": "calculator"
  },
  {
    "id": "profit-loss-calculator",
    "name": "Profit / Loss Calculator",
    "slug": "profit-loss-calculator",
    "category": "calculators",
    "description": "Analyze net sales margin, markup percentages, cost of goods, break-even targets, and total profitability with exact corporate finance equations offline.",
    "icon": "percent"
  },
  {
    "id": "fuel-cost-calculator",
    "name": "Fuel Cost Calculator",
    "slug": "fuel-cost-calculator",
    "category": "calculators",
    "description": "Calculate total trip mileage costs, estimate fuel volume consumption rate per distance, and compare vehicle mileage efficiencies to plan budgets easily.",
    "icon": "activity"
  },
  {
    "id": "unit-converter",
    "name": "Multi-Unit Converter",
    "slug": "unit-converter",
    "category": "converter",
    "description": "Convert multi-dimensional physical metrics across length, weight, volume, temperature, and speed units instantly with bidirectional client-side scaling ratios.",
    "icon": "refresh-cw"
  },
  {
    "id": "time-calculator",
    "name": "Time & Work Calculator",
    "slug": "time-calculator",
    "category": "calculators",
    "description": "Compute duration differences between two calendar dates, compile total working hours logs, or perform modular time math equations with zero effort.",
    "icon": "calendar"
  },
  {
    "id": "wifi-qr-generator",
    "name": "WiFi QR Code Generator",
    "slug": "wifi-qr-generator",
    "category": "social",
    "description": "Generate custom WiFi QR codes instantly. Share your wireless network name (SSID), password, and security type (WPA/WPA2, WEP, or Unsecured) so others can scan and connect instantly without typing.",
    "icon": "qr-code"
  },
  {
    "id": "vcard-qr-generator",
    "name": "vCard QR Code Generator",
    "slug": "vcard-qr-generator",
    "category": "social",
    "description": "Create premium, printable contact card QR codes (vCard format) to instantly share your phone number, email, website, and business address.",
    "icon": "qr-code"
  },
  {
    "id": "text-to-slug-generator",
    "name": "Text to Slug Generator",
    "slug": "text-to-slug-generator",
    "category": "seo",
    "description": "Convert plain text, article titles, or headlines into clean, SEO-friendly web URL slugs. Clean up special characters, strip stop words, adjust separators, and copy optimized output instantly.",
    "icon": "link"
  },
  {
    "id": "json-to-excel-converter",
    "name": "JSON to Excel Converter",
    "slug": "json-to-excel-converter",
    "category": "converter",
    "description": "Convert, format, and export JSON objects or arrays directly into high-fidelity Microsoft Excel (.xlsx), older Excel (.xls), OpenDocument Sheets (.ods), or standard CSV files with dynamic column selector, header renames, and structure flattening.",
    "icon": "table"
  },
  {
    "id": "curl-to-fetch-converter",
    "name": "cURL to Fetch Converter",
    "slug": "curl-to-fetch-converter",
    "category": "developer",
    "description": "Convert standard command-line cURL queries into clean modern JavaScript fetch() requests instantly. Includes automatic header extraction, form-data generation, body serialization, and async/await formatting templates.",
    "icon": "terminal"
  },
  {
    "id": "words-to-time-calculator",
    "name": "Words to Time Calculator",
    "slug": "words-to-time-calculator",
    "category": "calculators",
    "description": "Convert word count and plain text drafts into highly accurate speaking, reading, or presentation durations with configurable speed profiles and interactive speech slots planner.",
    "icon": "clock"
  },
  {
    "id": "text-line-counter",
    "name": "Text Line Counter",
    "slug": "text-line-counter",
    "category": "text",
    "description": "Instantly calculate precise line and paragraph statistics. Sort, trim, exclude empty or duplicate lines, and bulk inject formatted prefixes or line numbers into your documents.",
    "icon": "layout-list"
  },
  {
    "id": "blur-image",
    "name": "Blur Image",
    "slug": "blur-image",
    "category": "design",
    "description": "Instantly apply adjustable GPU-accelerated blur filters to your images. Customize blur radius, brightness, and contrast, compare with split-sliders, and download high-resolution formats.",
    "icon": "image"
  },
  {
    "id": "invert-image-color",
    "name": "Invert Image Color",
    "slug": "invert-image-color",
    "category": "design",
    "description": "Instantly invert image colors, select individual color spectrum channels, tweak post-inversion exposure levels, compare using live split-sliders, and download high-fidelity formats.",
    "icon": "refresh-cw"
  },
  {
    "id": "list-randomizer",
    "name": "List Randomizer",
    "slug": "list-randomizer",
    "category": "text",
    "description": "Shuffle raw elements randomly, generate balanced custom groups, draw random winners bias-free, and copy formatted lists instantly.",
    "icon": "shuffle"
  },
  {
    "id": "image-to-vectorization",
    "name": "Image to Vectorization",
    "slug": "image-to-vectorization",
    "category": "design",
    "description": "Convert PNG, JPG, or WebP bitmap graphics into high-fidelity scalable SVGs. Choose between multi-color posterization, high-contrast silhouettes, or line-sketch art, compare with split sliders, and export instantly.",
    "icon": "layers"
  },
  {
    "id": "unity-cpm-calculator",
    "name": "Unity CPM Calculator",
    "slug": "unity-cpm-calculator",
    "category": "calculators",
    "description": "Calculate your mobile app or game's ad earnings, eCPM, and ad impressions. Input active user counts and engagement stats to forecast daily, weekly, monthly, and annual publisher revenues.",
    "icon": "calculator"
  },
  {
    "id": "monetag-cpm-calculator",
    "name": "Monetag CPM Calculator",
    "slug": "monetag-cpm-calculator",
    "category": "calculators",
    "description": "Calculate your website's ad earnings, Popunder, Push, and Smartlink eCPMs. Input page views and traffic distribution tiers to project daily, weekly, monthly, and annual publisher revenues.",
    "icon": "calculator"
  },
  {
    "id": "adsterra-cpm-calculator",
    "name": "Adsterra CPM Calculator",
    "slug": "adsterra-cpm-calculator",
    "category": "calculators",
    "description": "Calculate and forecast your website's Adsterra ad earnings. Simulate dynamic returns across Popunders, Social Bars, Direct Links, Native Banners, and VAST Videos across global traffic tiers.",
    "icon": "calculator"
  },
  {
    "id": "arpdau-calculator",
    "name": "ARPDAU Calculator",
    "slug": "arpdau-calculator",
    "category": "calculators",
    "description": "Calculate Average Revenue Per Daily Active User (ARPDAU), estimate multi-source ad eCPMs, in-app transaction conversions, subscriber streams, and forecast daily/weekly/annual publisher revenues.",
    "icon": "trending-up"
  },
  {
    "id": "firebase-pricing-calculator",
    "name": "Firebase Pricing Calculator",
    "slug": "firebase-pricing-calculator",
    "category": "calculators",
    "description": "Calculate and forecast your Firebase Spark and Blaze plan monthly bills. Model Firestore reads/writes, Authentication phone verifications, Cloud Storage, and Functions costs.",
    "icon": "calculator"
  },
  {
    "id": "svg-vector-studio",
    "name": "SVG Vector Studio",
    "slug": "svg-vector-studio",
    "category": "design",
    "description": "An immersive vector workspace to view, edit, edit path layers, optimize markup, generate sprites, and extract dynamic metadata completely client-side.",
    "icon": "feather"
  },
  {
    "id": "monetization-calculator",
    "name": "Monetization and Finance Calculator",
    "slug": "monetization-calculator",
    "category": "calculators",
    "description": "Calculate and forecast website ad revenue, SaaS MRR, e-commerce sales, app store commissions, operating costs, net profit margins, and 12-month financial scaling models.",
    "icon": "calculator"
  },
  {
    "id": "etsy-fee-calculator",
    "name": "Etsy Seller Fee & Profit Calculator",
    "slug": "etsy-fee-calculator",
    "category": "calculators",
    "description": "Calculate exact Etsy listing fees, transaction fees, payment processing rates, offsite ads, COGS, net profit margins, break-even pricing, and target profit scenarios.",
    "icon": "shopping-bag"
  },
  {
    "id": "css-clip-path-generator",
    "name": "CSS Clip-Path Generator",
    "slug": "css-clip-path-generator",
    "category": "design",
    "description": "Design complex polygon, circle, ellipse, star, and banner clip-paths with live interactive visual node controllers and instant CSS / Tailwind export.",
    "icon": "scissors"
  },
  {
    "id": "css-triangle-generator",
    "name": "CSS Triangle Generator",
    "slug": "css-triangle-generator",
    "category": "design",
    "description": "Generate pure zero-DOM CSS border triangles and corner ribbons with custom directions, dimensions, and colors.",
    "icon": "play"
  },
  {
    "id": "github-zip-uploader",
    "name": "GitHub ZIP Uploader",
    "slug": "github-zip-uploader",
    "category": "developer",
    "description": "Upload and commit ZIP archives directly to any GitHub repository and branch right from your mobile or desktop browser without Git CLI or manual extraction.",
    "icon": "github"
  },
  {
    "id": "1031-exchange-calculator",
    "name": "1031 Exchange Calculator",
    "slug": "1031-exchange-calculator",
    "category": "calculators",
    "description": "Calculate deferred capital gains taxes, depreciation recapture, cash boot, mortgage debt relief, replacement basis, and IRS 45/180-day deadlines under IRC Section 1031.",
    "icon": "building-2"
  }
];
