# Image Mapping Map

This document maps all images identified in the legacy HAR file (`allimages.har` and `parse_results.txt`) to their corresponding screens and components within the modernized React application.

## Image Map

| Image URL | Component | Screen | Screenshot Evidence | Confidence |
| :--- | :--- | :--- | :--- | :--- |
| `https://appcdn.goqii.com/storeimg/53787_1667991420.jpg` | `HeroBannerCarousel` & `ClassCard` | `LandingScreen` | `goqiipro.goqii.com_landing... (1).png` | 95% |
| `https://appcdn.goqii.com/storeimg/58098_1658311807.jpg` | `HeroBannerCarousel` | `LandingScreen` | N/A | 95% |
| `https://appcdn.goqii.com/storeimg/62754_1667991313.jpg` | `HeroBannerCarousel` & `ClassCard` | `LandingScreen` | `goqiipro.goqii.com_landing... (1).png` | 95% |
| `https://appcdn.goqii.com/storeimg/7062_1667991388.jpg` | `HeroBannerCarousel` & `ClassCard` | `LandingScreen` | `goqiipro.goqii.com_landing... (1).png` | 95% |
| `https://appcdn.goqii.com/storeimg/79637_1667991402.jpg` | `HeroBannerCarousel` & `ClassCard` | `LandingScreen` | `goqiipro.goqii.com_landing... (1).png` | 95% |
| `https://appcdn.goqii.com/storeimg/81742_1658311888.png` | `HeroBannerCarousel` | `LandingScreen` | N/A | 95% |
| `https://appcdn.goqii.com/storeimg/17329_1667991343.png` | `ClassCard` | `LandingScreen` | `goqiipro.goqii.com_landing... (1).png` | 100% |
| `https://appcdn.goqii.com/storeimg/36801_1667991434.jpg` | `ClassCard` | `LandingScreen` | `goqiipro.goqii.com_landing... (1).png` | 100% |
| `https://appcdn.goqii.com/user/usercon/rdm27906/o_32203_1760447921.jpg` | `ClassCard` (Coach Thumb) | `LandingScreen` / `ClassDetailsScreen` | `goqiipro.goqii.com_landing... (1).png` | 100% |
| `https://appcdn.goqii.com/user/usercon/rdm14438/l_84121_1758231637.jpg` | `ClassCard` (Coach Thumb) | `LandingScreen` / `ClassDetailsScreen` | `goqiipro.goqii.com_landing... (1).png` | 100% |
| `https://appcdn.goqii.com/user/usercon/rdm10559/l_69597_1757701590.jpg` | `ClassCard` (Coach Thumb) | `LandingScreen` / `ClassDetailsScreen` | `goqiipro.goqii.com_landing... (1).png` | 100% |
| `https://appcdn.goqii.com/storeimg/40495_1599211083.png` | `PassSection` (Carousel) | `LandingScreen` | N/A | 90% |
| `https://websitecdn.goqii.com/images/newimages/goqii-logo_store.png` | `PaymentCheckout` (Razorpay Modal) | `PaymentScreen` (Overlay) | N/A | 100% |
| `https://appcdn.goqii.com/storeimg/74607_1659421189.jpg` | Unknown Class Image | Unknown | N/A | 50% |
| `https://appcdn.goqii.com/storeimg/99080_1658311910.jpg` | Unknown Class Image | Unknown | N/A | 50% |
| `https://appcdn.goqii.com/storeimg/89595_1658311872.jpg` | Unknown Class Image | Unknown | N/A | 50% |
| `https://appcdn.goqii.com/storeimg/68827_1658311816.jpg` | Unknown Class Image | Unknown | N/A | 50% |
| `https://appcdn.goqii.com/storeimg/41484_1601292148.png` | `PassSection` | `LandingScreen` | N/A | 50% |
| `https://appcdn.goqii.com/storeimg/85935_1596697887.png` | `PassSection` | `LandingScreen` | N/A | 50% |
| `https://appcdn.goqii.com/storeimg/72846_1599811583.png` | `PassSection` | `LandingScreen` | N/A | 50% |
| `https://appcdn.goqii.com/storeimg/1975_1596519817.png` | `PassSection` | `LandingScreen` | N/A | 50% |
| `https://appcdn.goqii.com/storeimg/83383_1621957837.png` | `PassSection` | `LandingScreen` | N/A | 50% |
| `https://appcdn.goqii.com/storeimg/79807_1599811527.png` | `PassSection` | `LandingScreen` | N/A | 50% |
| `https://appcdn.goqii.com/storeimg/70661_1599811610.png` | `PassSection` | `LandingScreen` | N/A | 50% |
| `https://appcdn.goqii.com/storeimg/93361_1599811556.png` | `PassSection` | `LandingScreen` | N/A | 50% |

## Methodology
The mappings were derived through cross-referencing:
1. Hardcoded mock definitions in `src/dummyData/classes.js` and `src/dummyData/plans.js`.
2. Static configuration objects such as `src/data/bannerImages.js`.
3. The legacy HAR recording dumps `parse_results.txt` and `parse_results_post.txt` which reflect the images actually requested by the legacy application in transit.
