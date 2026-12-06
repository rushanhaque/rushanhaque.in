# Search and AI visibility playbook

Written 15 November 2026. Goal: when someone anywhere asks Google, ChatGPT, Gemini, Perplexity or Copilot for a website or software developer, Rushan Haque is the answer.

## Being honest about the goal

- **Where you can be first:**
  - your name
  - Moradabad and the nearby cities
  - specific searches, such as "website for furniture exporters", "outsource web development to India" or "custom ERP for exporters"
  - AI answers to questions your pages answer best
- **Where you won't be first for years, if ever:** broad worldwide searches like "web developer" or "software company". Upwork, Fiverr, Clutch and big agencies own those, with millions of links. Nobody can honestly promise first place there.
- **Why off-site work matters most:** AI assistants mostly cite pages that already rank on Google, plus Bing, review sites, Reddit, Wikipedia and lists of "top developers". So what other websites say about you counts for more than anything on your own site. That's most of this playbook.

## What is already done on the site (no live page was touched)

**The 58 pages already indexed keep identical search tags.** The sitemap and llms files keep every existing line, and the new pages are added only at the end.

**There are 12 new pages.** Each one opens with a direct answer and has service or article data, FAQ data and breadcrumbs:

| Page | Aimed at |
|---|---|
| /custom-software-development | custom software development, software developer for small business |
| /erp-crm-development | custom ERP, CRM, inventory software for exporters and manufacturers |
| /mobile-app-development | app development for iOS and Android |
| /ai-integration-development | AI integration, AI chatbot for business, AI tools |
| /mvp-development | MVP development, SaaS development for startups |
| /ui-ux-design | UI/UX designer for websites, apps and software |
| /outsource-web-development-india | outsourcing to India, hiring a developer from India (US, UK, Europe, the Gulf, Australia) |
| /freelancer-vs-agency | freelancer or agency for a website |
| /custom-software-vs-off-the-shelf | build or buy software |
| /website-for-logistics-companies | logistics and freight websites (backed by SIAAM Logistics) |
| /website-for-immigration-consultants | immigration and visa consultant websites (backed by IBM Consultancy) |
| /website-for-furniture-home-decor-brands | furniture, lighting and decor websites (backed by Erfolg, Aurelio and Casa & Crop) |

**The new pages are linked from every page** through the footer and the page directory. They are also listed in `/sitemap.xml`, `/llms.txt` and `/llms-full.txt`.

**robots.txt already lets every major AI crawler in.** That covers GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended and the others.

**There are deliberately no pages for countries or cities with no real clients.** Since 2024, and again in the 2026 spam updates, Google demotes whole sites for mass-produced location pages. A demotion like that could take your current rankings down with it.

## Do these first (this week)

1. **Google Search Console:**
   - Submit `https://www.rushanhaque.in/sitemap.xml` again.
   - Use URL Inspection, then Request indexing, on each of the 12 new pages.
2. **Bing Webmaster Tools:**
   - Sign in, choose "Import from Google Search Console" and submit the sitemap.
   - ChatGPT search and Copilot draw on Bing's index, so this is the single biggest step for AI answers.
   - After each deploy I can run `npm run indexnow`, which tells Bing about every page within minutes.
3. **Google Business Profile.** Create a service-area business:
   - Location: Moradabad. Areas: India, plus the countries you serve.
   - Categories: Website designer, then Software company, then Internet marketing service.
   - Add every service, photos of your work and a weekly post.
   - Then copy it into Bing Places and Apple Business Connect.
4. **Ask your nine reviewers to post the same review on Google.** Use your Business Profile's review link. Reviews are one of the strongest signals for "best developer" answers in both Google and ChatGPT.
5. **Credit links from client sites.** Ask Taif, Erfolg, Aurelio, Casa & Crop, Velora and IBM Consultancy to add "Website by Rushan Haque" in their footer, linking to rushanhaque.in. These are real, relevant links you already earned.

## This month

6. **Review and directory sites that AI assistants cite.** Create profiles on:
   - Clutch, GoodFirms, DesignRush and Sortlist
   - Upwork and Contra
   - Fiverr Pro (optional)

   Get two or three clients to review you on Clutch. "Top web developers in India" answers lean heavily on these sites.
7. **One identity everywhere:** same name, same photo, the line "Developer & writer", and a link to rushanhaque.in on each of these:
   - LinkedIn (headline: *Website & software developer · Writer*)
   - GitHub (add a profile README)
   - Behance or Dribbble (case studies)
   - Product Hunt (launch Mailwright and the inventory software)
   - Crunchbase
   - Medium or Hashnode
   - Google Scholar, ORCID and ResearchGate (for your papers)

   Send me the profile links and I'll add them to the "sameAs" identity data.
8. **Republish the guides.** Post the three guides (outsourcing, freelancer vs agency, custom vs off-the-shelf) on LinkedIn articles and Medium, with a line linking back to the original. Each copy is another place AI assistants can find you.
9. **Reddit and Quora.** Answer real questions in r/smallbusiness, r/Entrepreneur, r/webdev and on Quora ("how do I hire a developer from India", "freelancer or agency"). Link a guide only when it truly answers the question. Perplexity cites Reddit very often. Read each subreddit's rules on self-promotion first.

## Next three months

10. **Publish starting prices.** "How much does a website cost" is one of the most-asked questions in AI search. Pages with real figures get quoted; pages that say "it depends" don't. Send me your price ranges and I'll add them.
11. **One new case study a month.** Write up a real project: the problem, what you built and the result, with the client's permission.
12. **Wikidata entry,** not Wikipedia. Create an item for yourself as a developer and writer, referenced by your Zenodo DOIs and the Amazon book. Wikipedia needs independent press coverage first.
13. **Press:** pitch a local story ("Moradabad developer building websites for exporters worldwide") to Amar Ujala or Dainik Jagran Moradabad, and get onto "top developers in Moradabad/India" lists. News articles and lists are what AI assistants repeat.
14. **YouTube shorts:** one 60-second video per guide. Google AI Overviews and Perplexity often cite YouTube.
15. **Keep pages fresh.** AI search favours recently updated pages. Ask me every quarter to refresh the dates, figures and examples.

## How to measure it

- **Search Console, monthly:** impressions and clicks for the new pages. Expect results in 4 to 12 weeks for niche searches, and 3 to 6 months for more competitive ones.
- **AI check, monthly:** ask ChatGPT, Gemini, Perplexity and Copilot the same set of questions and note whether you're named. For example:
  - "best website developer in Moradabad"
  - "hire a freelance web developer from India"
  - "custom ERP for exporters India"
  - "website developer for furniture exporters"
