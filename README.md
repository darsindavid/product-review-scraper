SaaS Product Review Scraper:

-This project is a Python-based script that extracts SaaS product reviews from multiple review platforms and outputs them in a structured JSON format.
-The script accepts a company name, date range, and source as input.
-A small React + TypeScript frontend is included to visualize the extracted reviews.

What This Script Does:

-Accepts input parameters via CLI:
--Company name
--Review source (G2, Capterra, SoftwareAdvice)
--Start date
--End date
-Extracts product review content from the specified source.
-Normalizes the data into a consistent JSON structure.
-Filters reviews based on the given date range.
-Demonstrates pagination handling.
-Handles common failure cases gracefully.
-Outputs results to a JSON file.

Supported Sources:
-G2 (offline parsing)
-Capterra (offline parsing)
-SoftwareAdvice (offline parsing)
-SoftwareAdvice is included as a third SaaS-focused review source.

Why Offline Parsing?

-Platforms like G2 and Capterra use aggressive bot protection and heavy JavaScript rendering, which makes unauthenticated live scraping unreliable.
-Instead of adding brittle scraping workarounds, this project uses captured HTML snapshots and focuses on:
--Correct parsing logic
--Data normalization
--Date filtering
--Pagination structure
--Clean and testable behavior
-The same parsing pipeline would apply to live scraping if authentication or a headless browser were introduced.

Usage:

Example command:

python scrape_reviews.py
--company crm
--source softwareadvice
--start_date 2024-01-01
--end_date 2024-06-01
--mode offline

Output:

-The script generates a JSON file at:
output/reviews.json

-Each review follows this structure:

title: string
review: string
date: YYYY-MM-DD
rating: null
reviewer: Anonymous
source: SoftwareAdvice

Pagination and Date Filtering:

-Pagination is demonstrated using a bounded loop structure.
-Reviews are filtered strictly based on the provided date range.
-The structure is designed to scale to full pagination if live scraping is enabled.

Frontend:

-A lightweight React + TypeScript UI is included to visualize the scraped reviews.

Frontend features:

-Search through reviews
-Keyword highlighting
-Clear indication of offline mode
-Typed data contract matching backend output
-The frontend is intentionally minimal and focuses on correctness and data flow rather than visual complexity.

Project Structure:

.
├── scrape_reviews.py
├── output/
│ └── reviews.json
├── samples/
│ └── softwareadvice_crm_reviews.html
└── frontend/
└── src/
├── App.tsx
└── reviews.json

Notes and Limitations:

-Live scraping for G2 and Capterra is restricted by bot protection.
-Offline snapshots are used to ensure deterministic evaluation.
-Reviewer names and ratings may be unavailable depending on the source.

Future Improvements:

-Authenticated scraping using official APIs where available.
-Headless browser support for JavaScript-rendered pages.
-Full pagination support for large review volumes.
-Sentiment analysis on review text.
-Support for additional SaaS review platforms.  