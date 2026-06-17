/**
 * src/screens/classHistory/ClassHistoryScreen.jsx
 *
 * Route: /classhistory/:userId
 * Confirmed from goqii-network.har line 590:
 *   GET https://goqiipro.goqii.com/classhistory/OVdxMzBGMjZnWWpqWU1URmVOazZKUT09
 *   → API: fetch_class_join_history
 *
 * Layout:
 *   1. Fixed header with back button
 *   2. "My Class History" page title
 *   3. Scrollable list of past classes (ClassHistoryCard)
 *   4. Empty state when no history
 *
 * ClassHistoryCard shows:
 *   - Class thumbnail (left)
 *   - Title, coach, date, duration (right)
 *   - Status badge: "Joined" / "Missed"
 *   - GOQii Cash earned
 */
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getClassJoinHistory } from "../../netwrokmanager/playservices/classService";
import { formatRelativeDate, formatClassTime } from "../../utils/dateHelpers";
import { ctEvent, CT_EVENTS } from "../../utils/clevertap";
import { IMAGE_MAP } from "../../data/imageMap";
import { toast } from "react-toastify";
import "./classHistory.css";

// ── Dummy history from HAR — class images confirmed from images.har ────────
const DUMMY_HISTORY = [
  {
    classId: 6742,
    title: "Anxiety Release Flow Find Your Calm",
    coachName: "Coach Kanchan",
    dateTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    duration: "45 Min",
    type: "Yoga",
    imageUrl: "https://appcdn.goqii.com/storeimg/62754_1667991313.jpg",
    status: "joined",   // "joined" | "missed"
    cashEarned: 100,
  },
  {
    classId: 6743,
    title: "Sweat and Burn with High Energy Cardio Blast",
    coachName: "Coach Shikha",
    dateTime: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    duration: "45 Min",
    type: "Cardio",
    imageUrl: "https://appcdn.goqii.com/storeimg/17329_1667991343.png",
    status: "missed",
    cashEarned: 0,
  },
  {
    classId: 6744,
    title: "Belly Fat Burner Yoga Core Flow",
    coachName: "Coach Rachana",
    dateTime: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    duration: "45 Min",
    type: "Yoga",
    imageUrl: "https://appcdn.goqii.com/storeimg/7062_1667991388.jpg",
    status: "joined",
    cashEarned: 100,
  },
  {
    classId: 6745,
    title: "Flat Abs Formula with Core Shred Workout",
    coachName: "Coach Shikha",
    dateTime: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    duration: "45 Min",
    type: "Strengthening",
    imageUrl: "https://appcdn.goqii.com/storeimg/79637_1667991402.jpg",
    status: "joined",
    cashEarned: 100,
  },
];

// ── ClassHistoryCard ────────────────────────────────────────────────────────
function ClassHistoryCard({ item }) {
  const title = item.title || item.className || item.class_name || item.name || "";
  const coachName = item.coachName || item.coach_name || "";
  const dateTime = item.dateTime || item.start_time || item.classDate || item.date || item.start_date;
  const duration = item.duration || item.class_duration || "45 mins";
  const imageUrl = item.imageUrl || item.banner_image || item.image_url || IMAGE_MAP.CLASS_IMAGES.FALLBACK;
  const status = item.status || item.booking_status || "missed";
  const cashEarned = item.cashEarned || item.cash_earned || 0;
  
  const isJoined = status.toLowerCase() === "joined" || status.toLowerCase() === "attended";

  return (
    <div className="ch-card">
      {/* Thumbnail */}
      <div className="ch-card-thumb">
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
          loading="eager"
          className="ch-card-img"
        />
      </div>

      {/* Content */}
      <div className="ch-card-content">
        <div className="ch-card-title">{title}</div>
        <div className="ch-card-coach">{coachName}</div>
        <div className="ch-card-meta">
          <span>{formatRelativeDate(dateTime)} {formatClassTime(dateTime)}</span>
          <span className="ch-card-dot">·</span>
          <span>{duration}</span>
        </div>

        {/* Bottom row: status badge + cash */}
        <div className="ch-card-bottom">
          <span
            className="ch-status-badge"
            style={{
              backgroundColor: isJoined ? "#e8f5e9" : "#fce4ec",
              color: isJoined ? "#2e7d32" : "#c62828",
            }}
          >
            {isJoined ? "✓ Joined" : "✗ Missed"}
          </span>

          {isJoined && cashEarned > 0 && (
            <span className="ch-cash-earned">
              ⊙ +{cashEarned} Cash
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Main Screen ──────────────────────────────────────────────────────────────
export default function ClassHistoryScreen() {
  const { userId } = useParams();
  const navigate = useNavigate();

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userId) sessionStorage.setItem("goqiiUserId", userId);
    ctEvent(CT_EVENTS.CLASS_HISTORY_VIEW, { userId });

    setLoading(true);
    getClassJoinHistory()
      .then((data) => {
        const list = data?.data || data?.history || data || [];
        setHistory(Array.isArray(list) && list.length ? list : (process.env.REACT_APP_ENABLE_MOCK_FALLBACK === 'true' ? DUMMY_HISTORY : []));
      })
      .catch((err) => {
        console.error("Failed to fetch history from API", err);
        if (process.env.REACT_APP_ENABLE_MOCK_FALLBACK === 'true') {
          console.warn("Using fallback data for DUMMY_HISTORY");
          toast.warning("Using fallback data. Live API unavailable.");
          setHistory(DUMMY_HISTORY);
        } else {
          toast.error("Failed to load class history");
          setHistory([]);
        }
      })
      .finally(() => setLoading(false));
  }, [userId]);

  return (
    <div className="ch-wrapper">
      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div className="ch-header">
        <button className="ch-back-btn" onClick={() => navigate(-1)}>
          ‹ Back
        </button>
        <span className="ch-header-title">Class History</span>
        <div style={{ width: 60 }} />
      </div>

      {/* ── Content ─────────────────────────────────────────────────────── */}
      <div className="ch-content">
        {loading ? (
          /* Loading skeletons */
          [1, 2, 3].map((i) => (
            <div key={i} className="ch-skeleton-card">
              <div className="ch-skeleton-thumb" />
              <div style={{ flex: 1, padding: "8px 0" }}>
                <div className="ch-skeleton-line" style={{ width: "70%", height: 14, marginBottom: 8 }} />
                <div className="ch-skeleton-line" style={{ width: "50%", height: 12, marginBottom: 6 }} />
                <div className="ch-skeleton-line" style={{ width: "40%", height: 12 }} />
              </div>
            </div>
          ))
        ) : history.length === 0 ? (
          /* Empty state */
          <div className="ch-empty">
            <div className="ch-empty-icon">🏋️</div>
            <div className="ch-empty-title">No class history yet</div>
            <div className="ch-empty-subtitle">
              Book and attend a GOQii Pro class to see your history here.
            </div>
            <button
              className="ch-browse-btn"
              onClick={() => navigate(`/landing/${userId}`)}
            >
              Browse Classes
            </button>
          </div>
        ) : (
          /* History list */
          <>
            <div className="ch-list-header">
              {history.length} {history.length === 1 ? "class" : "classes"} attended
            </div>
            {history.map((item) => (
              <ClassHistoryCard key={item.classId} item={item} />
            ))}
          </>
        )}
      </div>
    </div>
  );
}
