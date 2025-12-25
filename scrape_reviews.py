import argparse
import requests
from bs4 import BeautifulSoup


def fetch_g2_reviews(company_slug):
    url = f"https://www.g2.com/products/{company_slug}/reviews"
    headers = {
        "User-Agent": "Mozilla/5.0"
    }

    response = requests.get(url, headers=headers)
    response.raise_for_status()

    soup = BeautifulSoup(response.text, "lxml")
    return soup


def extract_one_g2_review(soup):
    review_block = soup.find("div", class_="paper")

    if not review_block:
        return None

    title_tag = review_block.find("h3")
    body_tag = review_block.find("p")
    rating_tag = review_block.find("span", attrs={"aria-label": True})

    review = {
        "title": title_tag.text.strip() if title_tag else None,
        "review": body_tag.text.strip() if body_tag else None,
        "rating": rating_tag["aria-label"] if rating_tag else None
    }

    return review


def main():
    parser = argparse.ArgumentParser(description="Scrape product reviews")
    parser.add_argument("--company", required=True)
    parser.add_argument("--source", required=True, choices=["g2", "capterra"])
    parser.add_argument("--start_date", required=True)
    parser.add_argument("--end_date", required=True)

    args = parser.parse_args()

    if args.source == "g2":
        soup = fetch_g2_reviews(args.company.lower())
        review = extract_one_g2_review(soup)
        print(review)
