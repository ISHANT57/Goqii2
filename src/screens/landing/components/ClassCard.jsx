/**
 * src/screens/landing/components/ClassCard.jsx
 *
 * Individual class card component.
 * Exact visual match to screenshot cards:
 * - Background image (coach photo)
 * - Back shadow gradient overlay
 * - Title (white, bold, truncated)
 * - Coach name (white)
 * - Date + time (white, small)
 * - Duration with bullet separator
 * - User avatar group (overlapping circles)
 * - "Book" green button (top-right)
 * - "+100" GOQii cash badge (yellow)
 */
import React from "react";
import { useNavigate } from "react-router-dom";
import { formatRelativeDate, formatClassTime } from "../../../utils/dateHelpers";
import { GOQII_CASH_LABEL } from "../../../utils/constants";
import { isClassBooked } from "../../../utils/bookingState";
import { IMAGE_MAP } from "../../../data/imageMap";

export default function ClassCard({ classData, onBook, index }) {
  const navigate = useNavigate();
  const classId = classData.classId || classData.id;
  const title = classData.title || classData.className || classData.class_name || classData.name || "";
  const coachName = classData.coachName || classData.coach_name || "";
  const dateTime = classData.dateTime || classData.start_time || classData.classDate || classData.date || classData.start_date;
  const timeLabel = classData.timeLabel || classData.time_label || "";
  const duration = classData.duration || classData.class_duration || "45 mins";
  let imageUrl = classData.imageUrl || classData.banner_image || classData.image_url || IMAGE_MAP.CLASS_IMAGES.FALLBACK;
  if (typeof imageUrl === 'string' && imageUrl.startsWith('/')) {
    imageUrl = process.env.PUBLIC_URL ? process.env.PUBLIC_URL + imageUrl : imageUrl;
  }
  const coachImages = classData.coachImages || classData.coach_images || [];
  const joiningCount = classData.joiningCount || classData.joining_count || 0;
  
  // Single source of truth for booking state
  const isBooked = isClassBooked(classId);

  let displayTime = timeLabel;
  if (!displayTime && dateTime) {
    const rel = formatRelativeDate(dateTime);
    const tm = formatClassTime(dateTime);
    displayTime = (rel || tm) ? `${rel} ${tm}`.trim() : dateTime;
  }

  const handleCardClick = () => {
    const userId = sessionStorage.getItem("goqiiUserId") || "demo";
    navigate(`/classDetails/${userId}/${classId}`);
  };

  return (
    <div
      onClick={handleCardClick}
      style={{
        position: "relative",
        width: "100%",
        height: 220,
        borderRadius: 10,
        overflow: "hidden",
        marginBottom: 12,
        cursor: "pointer",
      }}
    >
      {/* Background image */}
      <img
        src={`/images/${title}.jpg`}
        onError={(e) => {
          if (e.target.src.includes('/images/')) {
            e.target.src = imageUrl;
          } else {
            e.target.onerror = null;
            e.target.src = IMAGE_MAP.CLASS_IMAGES.FALLBACK;
          }
        }}
        alt={title || "Class"}
        width={720}
        height={490}
        decoding="async"
        loading={index <= 1 ? "eager" : "lazy"}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
        }}
      />

      {/* Dark gradient overlay at bottom */}
      <div
        className="back-shadow"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "65%",
          backgroundImage:
            "linear-gradient(180deg, transparent, rgba(0,0,0,0.89))",
          borderRadius: 10,
          paddingBottom: "0.5rem",
        }}
      />

      {/* Bottom content overlay */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "12px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end"
        }}
      >
        {/* Left Side: Title, Coach, Date/Time */}
        <div style={{ flex: 1, paddingRight: "12px" }}>
          <div
            style={{
              color: "#fff",
              fontSize: "14px",
              fontWeight: 600,
              overflow: "hidden",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              marginBottom: "2px",
            }}
          >
            {title}
          </div>
          <div
            style={{
              color: "#fff",
              fontSize: "12px",
              marginBottom: "2px",
            }}
          >
            {coachName}
          </div>
          <div style={{ color: "#fff", fontSize: "12px", display: "flex", alignItems: "center" }}>
            {displayTime} <span style={{ margin: "0 4px" }}>•</span> {duration}
          </div>
        </div>

        {/* Bottom Right: Book Button & Avatars */}
        <div style={{ position: "absolute", bottom: "16px", right: "12px", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "6px" }}>
          
          <div style={{ position: "relative" }}>
            <button
              style={{
                backgroundColor: isBooked ? "#00b274" : "#00a860",
                color: "#fff",
                border: "none",
                borderRadius: "20px",
                padding: "6px 20px",
                fontSize: "3.2cqi",
                fontWeight: "700",
                cursor: "pointer",
                boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
              }}
              onClick={(e) => {
                e.stopPropagation();
                if (onBook) onBook(classData);
              }}
            >
              {isBooked ? "Booked" : "Book"}
            </button>

            {/* Reward Coin Badge */}
            <div
              style={{
                position: "absolute",
                bottom: "-6px",
                right: "-6px",
                backgroundColor: "#fbb03b",
                color: "#000",
                fontSize: "9px",
                fontWeight: "700",
                borderRadius: "10px",
                padding: "2px 6px",
                border: "1px solid #fff",
                boxShadow: "0 1px 3px rgba(0,0,0,0.2)"
              }}
            >
              +100
            </div>
          </div>

          {/* Avatars */}
          {coachImages && coachImages.length > 0 && (
            <div style={{ display: "flex", alignItems: "center", color: "#fff" }}>
              <div style={{ display: "flex", marginRight: "4px" }}>
                {coachImages.slice(0, 3).map((imgUrl, i) => (
                  <img
                    key={i}
                    src={imgUrl}
                    alt="participant"
                    width={22}
                    height={22}
                    loading="lazy"
                    style={{
                      borderRadius: "50%",
                      border: "1px solid #fff",
                      objectFit: "cover",
                      marginLeft: i > 0 ? "-8px" : 0,
                      position: "relative",
                      zIndex: 3 - i
                    }}
                  />
                ))}
              </div>
              {joiningCount > 0 && (
                <span style={{ color: "#fff", fontSize: "10px", marginLeft: "4px" }}>
                  joining
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
