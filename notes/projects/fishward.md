# Fishward

## Thesis
- Builders previously could not experience with personal-use-case app ideas due to the expense of coding
- Vibe coding tools like Claude and Lovable make it viable to build tools tailored exactly to how you think and work
- Small personal projects can be great places to develop skills around turning prduct ideas into real products using AI to craft thorough solutions

## The Problem (Personal)
- Using multiple disconnected tools to manage fishing: notes apps, browser 
  tabs for river data, weather apps, memory for past locations
- No single place that combines conditions + history + planning
- Can't easily answer "where should I fish this weekend given what I know?"
- Can't remember what the conditions are in my favorite spots the last time I fished there
    - Was I successful?
    - Where was I successful?
    - What was the water like?

## Core Features
### Data Consolidation
- Personal fishing notes and catch logs
- Quick audio note to structured data AI feature to allow quick logs on the river
- Real-time river flow data (USGS integration)
- Weather data
- Map / location tracking

### AI Enhanced River Data
- AI summarized water and weather data to tell what fishing conditions were like and will be like
    - Take historical flow data to determine how low or high the river was and how clear it was
    - Use temperature history to make judgements about what happened

### AI Trip Planning Assistant
- Conversational interface to plan future trips
- Takes into account personal fishing history
- Pulls in weather forecast
- Outputs structured data: recommended locations, dates, conditions
- Gets smarter the more you log

## What's Built So Far
- Personal fishing notes and catch logs
- Quick audio note to structured data AI feature to allow quick logs on the river
- Real-time and historical river flow data (USGS integration)
- Weather data
- Map / location tracking and spot tracking UI
- AI trip planning assistant (May 2026)
- Bay maps with NOAA tides / water level, wind, and weather forecast layers (Nov 2026, still cluttered)

## What's Next
- AI summaries and insights from river and weather data
- Reduce bay map clutter

## Timeline
- Mar 2026: four-hour Lovable demo, hosted as catchapp subdomain of kyle-mcleod.io
- May 2026: trip planner
- Nov 3, 2026: new brand and hosting
    - Ended the Lovable version; moved to Claude Code to consolidate approaches and invest more in the app
    - Name: Fishward = pointing people "toward fish", playful brand
    - Design: Mobbin, Strava as reference for map interaction and logging
    - Hosting: own domain fishwardai.com on Cloudflare
- Nov 10-23, 2026: adding bays
    - Guide trip in the bay: guides pick spots by weather, tides, reading the water; use maps, notes, voice memos; keep journals and want AI to make them queryable; guides share with each other
    - Goal: give all anglers the data and tools guides use, even crudely; not a guide-only redesign
    - Challenge: wade stretch vs float vs bay section are different map shapes; maps, spots, areas need redesign; find and overlay bay data
    - Steps: sample data for one bay area, Mobbin research on map info layers, iterate layers; rework data model so water bodies handle large areas and small spots; push the UI until it breaks
    - Corpus Christi test: planned and logged trip in new map view; map cluttered, tide and weather display useful
- Portfolio: update posts live at /work/fishward/updates/<slug> (src/content/updates/fishward/)

## Interesting Angles / Talking Points
- Personal apps as a new product category enabled by Claude
- AI makes complicated and messy data integrations go quicker
    - USGS had a bunch of messy data AI helped me reason through and clean in 2 days
    - AI allowed me to easily build with the google maps API which is widely used but would have been hard for me to learn how to build with
- The AI planning layer is the differentiator — not just a log, but a 
  decision-making tool
- AI takes features to the next level and gets closer to "job to be done"
    - What would I want to do if I was on the river? - voice note -> AI -> structured log data
    - What do I really want from the water flow data? - USGS flow data -> AI summary skill -> water data insights
- Speed of build: one person, small scope, real utility

## Open Questions / Exploring
- App name (resolved Nov 2026: Fishward)
- Mobile app vs web based site
- Creating better AI prompts and skills to more efficiently craft thoughthful product features

## Portfolio Angle
- Shows product thinking on a small scope: real problem, real data, 
  real AI utility
- Demonstrates the pattern: personal pain point → structured solution → 
  AI layer on top
- Counterpoint to ERPForge: proves the thesis works at any scale
- Working through real challenges that integration projects face at a much quicker pace