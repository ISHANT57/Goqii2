/**
 * src/screens/landing/components/BannerSection.jsx
 *
 * Hero banner with:
 * - Gradient background: linear-gradient(45deg, #fc6076, #fc6a71 10%, #feb645 90%)
 * - Right-aligned coach/product illustration
 * - Left-aligned marketing text + GOQii Pro logo
 * Image URLs from goqii-network.har (storecdn.goqii.com)
 */
import React from "react";

// Banner hero images confirmed from HAR
const BANNER_IMAGE = "https://storecdn.goqii.com/emailer/85981_1778507545.jpg";
const GOQII_PRO_LOGO = "https://websitecdn.goqii.com/images/newimages/goqii-logo_store.png";

export default function BannerSection() {
  return (
    <section className="banner">
      <div className="banner-wrapper">
        {/* Right: coach illustration */}
        <div className="banner-inner">
          <img
            src={BANNER_IMAGE}
            alt="GOQii Pro Coach"
            width={1080}
            height={450}
            decoding="async"
            loading="eager"
            style={{
              width: "100%",
              maxWidth: "160px",
              objectFit: "contain",
            }}
            onError={(e) => {
              // Fallback to a storecdn image from HAR if primary fails
              e.target.src =
                "https://storecdn.goqii.com/emailer/44203_1778507906.jpg";
            }}
          />
        </div>

        {/* Left: marketing text */}
        <div
          className="banner-text"
          style={{ left: "16px", top: "24px", right: "50%" }}
        >
          <div className="head" style={{ fontFamily: '"Open Sans", sans-serif' }}>
            Get guidance on form,{" "}
            <span>technique and posture</span>
            <br />
            from a Master Trainer on
          </div>

          {/* GOQii Pro branding text */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginTop: "6px",
              gap: "4px",
            }}
          >
            {/* GOQii flag emoji + PRO text matching screenshot */}
            <span style={{ fontSize: "14px" }}>🇮🇳</span>
            <span
              style={{
                fontFamily: '"Open Sans", sans-serif',
                fontWeight: 700,
                fontSize: "3.5vw",
                color: "#fff",
                letterSpacing: "0.5px",
              }}
            >
              GOQii PRO
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
