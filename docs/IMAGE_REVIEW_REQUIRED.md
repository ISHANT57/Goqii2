# Image Mapping Review Required

The following image mappings require manual review because they could not be mapped with > 95% confidence from the available code, static configuration, or limited dummy data payloads. 

## Mappings Requiring Review

1. **Unknown Class Images**
   - `https://appcdn.goqii.com/storeimg/74607_1659421189.jpg`
   - `https://appcdn.goqii.com/storeimg/99080_1658311910.jpg`
   - `https://appcdn.goqii.com/storeimg/89595_1658311872.jpg`
   - `https://appcdn.goqii.com/storeimg/68827_1658311816.jpg`
   *Reasoning:* Found in the HAR file as requested immediately following known class card images, suggesting they are class thumbnails for classes that are not currently captured in the `DUMMY_CLASSES` fallback slice. We need to verify which exact classes they belong to by matching them against a full API payload dump.

2. **Unknown PassSection Carousel Badges/Icons**
   - `https://appcdn.goqii.com/storeimg/41484_1601292148.png`
   - `https://appcdn.goqii.com/storeimg/85935_1596697887.png`
   - `https://appcdn.goqii.com/storeimg/72846_1599811583.png`
   - `https://appcdn.goqii.com/storeimg/1975_1596519817.png`
   - `https://appcdn.goqii.com/storeimg/83383_1621957837.png`
   - `https://appcdn.goqii.com/storeimg/79807_1599811527.png`
   - `https://appcdn.goqii.com/storeimg/70661_1599811610.png`
   - `https://appcdn.goqii.com/storeimg/93361_1599811556.png`
   *Reasoning:* These were downloaded around the time the subscription plans were loaded. They are highly likely to be the thematic badge icons ("star", "diamond") used on the `PassSection` carousel for Silver, Gold, and Platinum plans. However, `src/dummyData/plans.js` maps `iconUrl` generically or uses a local string `iconType` instead of explicitly linking to these CDN URLs. We must check the live `fetch_pro_plans_web` payload to map these badges correctly.
