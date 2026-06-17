/**
 * src/screens/classDetails/ClassDetailsScreen.jsx
 *
 * Route: /classDetails/:userId/:classId
 * Confirmed from goqii-network.har line 560:
 *   GET https://goqiipro.goqii.com/classDetails/OVdxMzBGMjZnWWpqWU1URmVOazZKUT09/6746
 *   → API: fetch_pro_classes_details?classId=6746
 *
 * Layout (inferred from LandingScreen visual system):
 *   1. Back button header
 *   2. Full-bleed hero image (class imageUrl)
 *   3. White content card overlapping hero
 *      a. Title (bold navy)
 *      b. Coach name
 *      c. Date/Time + Duration row
 *      d. Type badge chip
 *      e. Description / what-to-expect section
 *      f. Participant avatar row
 *   4. Sticky bottom bar: "Book Now" green button
 */
import React, { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProClassDetails, bookProClassService } from "../../netwrokmanager/playservices/classService";
import { getMySlotDetails, getMyPlan, getProPlansWeb } from "../../netwrokmanager/playservices/planService";
import BookingModal from "../landing/components/BookingModal";
import PaymentCheckout from "../landing/components/PaymentCheckout";
import CLASS_AVAILABILITY from "../../data/classAvailability";
import DUMMY_PLANS from "../../dummyData/plans";
import DUMMY_MY_PLAN from "../../dummyData/myPlan";
import { formatRelativeDate, formatClassTime } from "../../utils/dateHelpers";
import { ctEvent, CT_EVENTS } from "../../utils/clevertap";
import { toast } from "react-toastify";
import { isClassBooked, bookClass } from "../../utils/bookingState";
import { IMAGE_MAP } from "../../data/imageMap";
import "./classDetails.css";

export default function ClassDetailsScreen() {
  const { userId, classId } = useParams();
  const navigate = useNavigate();

  const [classData, setClassData]     = useState(null);
  const [myPlan, setMyPlan]           = useState(null);
  const [slotDetails, setSlotDetails] = useState(null);
  const [loading, setLoading]         = useState(true);
  const [bookModalOpen, setBookModalOpen]   = useState(false);
  const [payModalOpen, setPayModalOpen]     = useState(false);
  const [paymentPlan, setPaymentPlan]       = useState(null);
  const [plans, setPlans]                   = useState([]);

  useEffect(() => {
    if (userId) sessionStorage.setItem("goqiiUserId", userId);
    ctEvent(CT_EVENTS.CLASS_DETAILS_VIEW, { classId, userId });

    setLoading(true);

    // Fetch real class details from API
    getProClassDetails(classId)
      .then((data) => {
        let classObj = data?.data || data?.class || data;
        const found = CLASS_AVAILABILITY.find((c) => String(c.classId) === String(classId));
        if (classObj) {
          // Merge with local fallback data to ensure title and images are present even if API response has different keys
          if (found) {
            classObj = { ...found, ...classObj };
            // Ensure title doesn't get wiped out if API has a different key
            classObj.title = classObj.title || classObj.classTitle || classObj.class_title || found.title;
          }
          setClassData(classObj);
        } else {
          // Fallback entirely
          setClassData(found || CLASS_AVAILABILITY[0]);
        }
      })
      .catch((err) => {
        console.error("Failed to load class details from API", err);
        if (process.env.REACT_APP_ENABLE_MOCK_FALLBACK === 'true') {
          console.warn("Using fallback data for CLASS_AVAILABILITY");
          toast.warning("Using fallback data. Live API unavailable.");
          const found = CLASS_AVAILABILITY.find((c) => String(c.classId) === String(classId));
          setClassData(found || CLASS_AVAILABILITY[0]);
        } else {
          toast.error("Failed to load class details");
          setClassData(null);
        }
      })
      .finally(() => setLoading(false));

    // Fetch plans
    getProPlansWeb()
      .then((res) => {
        const list = res?.data || res?.plans || res || [];
        setPlans(list);
      })
      .catch(() => {});

    // Fetch plan/slot data
    getMyPlan()
      .then((d) => setMyPlan(d?.data || d?.plan || d || (process.env.REACT_APP_ENABLE_MOCK_FALLBACK === 'true' ? DUMMY_MY_PLAN : null)))
      .catch((err) => {
        console.error("Failed to load my plan", err);
        if (process.env.REACT_APP_ENABLE_MOCK_FALLBACK === 'true') {
          console.warn("Using fallback data for DUMMY_MY_PLAN");
          setMyPlan(DUMMY_MY_PLAN);
        } else {
          setMyPlan(null);
        }
      });

    getMySlotDetails()
      .then((d) => setSlotDetails(d?.data || d?.slots || d || null))
      .catch(() => setSlotDetails(null));
  }, [userId, classId]);

  const handleBook = useCallback(() => {
    ctEvent(CT_EVENTS.CLASS_BOOK_CLICK, { classId });
    setBookModalOpen(true);
  }, [classId]);

  const handleConfirmBook = useCallback(async () => {
    const remaining = slotDetails?.remainingSlots ?? (myPlan?.isExpired === "Y" ? 0 : 1);
    if (remaining <= 0) {
      setBookModalOpen(false);
      if (plans && plans.length > 0) {
        setPaymentPlan(plans[0]);
      } else {
        setPaymentPlan(DUMMY_PLANS[0]);
      }
      setPayModalOpen(true);
    } else {
      setBookModalOpen(false);
      try {
        toast.info("Booking class...", { autoClose: 1000 });
        await bookProClassService(classId);
        
        bookClass(classId); // Persist mock booking
        toast.success("Booking confirmed!");
        
        // Refresh slot details
        getMySlotDetails()
          .then((d) => setSlotDetails(d?.data || d?.slots || d || null))
          .catch(() => {});
      } catch (err) {
        console.error("Booking API failed, trying fallback...", err);
        if (process.env.REACT_APP_ENABLE_MOCK_FALLBACK === 'true') {
          bookClass(classId);
          toast.success("Booking confirmed! (Demo Mode)");
        } else {
          toast.error("Failed to book class. Please try again.");
        }
      }
    }
  }, [slotDetails, myPlan, classId, plans]);

  // ── Loading skeleton ──────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="cd-wrapper">
        <div className="cd-header">
          <button className="cd-back-btn" onClick={() => navigate(-1)}>
            ‹ Back
          </button>
        </div>
        <div className="cd-skeleton-hero" />
        <div style={{ padding: "16px" }}>
          <div className="cd-skeleton-text" style={{ width: "70%", height: 20, marginBottom: 12 }} />
          <div className="cd-skeleton-text" style={{ width: "50%", height: 14, marginBottom: 8 }} />
          <div className="cd-skeleton-text" style={{ width: "40%", height: 14 }} />
        </div>
      </div>
    );
  }

  if (!classData) return null;

  const title = classData.title || classData.classTitle || classData.class_title || classData.className || classData.class_name || classData.name || "";
  const coachName = classData.coachName || classData.coach_name || "";
  const dateTime = classData.dateTime || classData.start_time || classData.classDate || classData.date || classData.start_date;
  const timeLabel = classData.timeLabel || classData.time_label || "";
  const duration = classData.duration || classData.class_duration || "45 mins";
  const type = classData.type || classData.category || "";
  let imageUrl = classData.imageUrl || classData.banner_image || classData.image_url || IMAGE_MAP.CLASS_IMAGES.FALLBACK;
  if (typeof imageUrl === 'string' && imageUrl.startsWith('/')) {
    imageUrl = process.env.PUBLIC_URL ? process.env.PUBLIC_URL + imageUrl : imageUrl;
  }
  const coachImages = classData.coachImages || classData.coach_images || [];
  const joiningCount = classData.joiningCount || classData.joining_count || 0;
  
  // Use global source of truth instead of volatile backend strings which may cause truthiness bugs
  const isBooked = isClassBooked(classId);

  if (isBooked) {
    const handleIphoneRedirect = () => {
      const queryStruct = '&fsn=61&fssn=0&fai=%7B%22url%22%3A%22https%3A%2F%2Fgoqiipro.goqii.com%2FclassDetails%2FOVdxMzBGMjZnWWpqWU1URmVOazZKUT09%2F' + classId + '%22%2C%22title%22%3A%22Book+Your+Pro+Class%22%2C%22type%22%3A%22videoCall%22%2C%22askpermission%22%3A%220%22%7D';
      window.location.href = "goqiiapp://";
      setTimeout(() => {
        window.location.href = "https://apps.apple.com/in/app/goqii/id904934770?mt=8" + queryStruct;
      }, 10);
    };

    const playStoreUrl = `https://play.google.com/store/apps/details?id=com.betaout.GOQii&hl=en&referrer=%26fsn%3D61%26fssn%3D0%26fai%3D%7B%22url%22%3A%22https%3A%2F%2Fgoqiipro.goqii.com%2FclassDetails%2FOVdxMzBGMjZnWWpqWU1URmVOazZKUT09%2F${classId}%22%2C%22title%22%3A%22Book+Your+Pro+Class%22%2C%22type%22%3A%22videoCall%22%2C%22askpermission%22%3A%220%22%7D`;

    return (
      <div className="cd-booked-success-container">
        {/* Header */}
        <header className="cd-booked-header">
          <div className="cd-booked-header-content-inner">
            <button className="cd-booked-back-btn" onClick={() => navigate(`/landing/${userId}`)}>
              <i className="fa fa-angle-left" />
            </button>
            <div id="logo">
              <a href="https://goqii.com/in-en">
                <img 
                  src="https://storecdn.goqii.com/media/store-img/goqii-logo_store.png" 
                  alt="GOQii Logo" 
                  className="cd-booked-header-logo"
                />
              </a>
            </div>
            <div style={{ width: 36 }} />
          </div>
        </header>

        {/* Content */}
        <div className="container" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '4rem 1rem' }}>
          <div className="header" style={{ textAlign: 'center' }}>
            <h1 className="cd-booked-body-title">Download the GOQii app</h1>
            <div className="cd-booked-badges">
              <a href={playStoreUrl} target="_blank" rel="noopener noreferrer" className="cd-booked-badge-link">
                <img 
                  src="https://appcdn.goqii.com/storeimg/45358_1724147165.png" 
                  alt="Get it on Google Play" 
                  className="cd-booked-store-badge"
                />
              </a>
              <img 
                src="https://appcdn.goqii.com/storeimg/72966_1724147201.png" 
                className="cd-booked-store-badge" 
                style={{ cursor: "pointer" }} 
                alt="Download on the App Store" 
                onClick={handleIphoneRedirect}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="footemain">
          <div className="container-fluid" style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px 16px 12px' }}>
            <div className="row" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div className="col-md-9" style={{ flex: '1 1 300px' }}>
                <div className="footerlinks text-left">
                  <ul className="p-l-0" style={{ listStyle: 'none', padding: 0, margin: '0 0 12px 0', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                    <li><a href="https://goqii.com/in-en/privacypolicy" target="_blank" rel="noopener noreferrer">Privacy Policy</a></li>
                    <li><a href="https://goqii.com/in-en/terms" target="_blank" rel="noopener noreferrer">Terms of Use</a></li>
                    <li><a href="https://goqii.com/startupguide" target="_blank" rel="noopener noreferrer">Startup Guide</a></li>
                  </ul>
                </div>
                <div className="footerlinks text-left" style={{ marginTop: '12px' }}>
                  <ul className="p-l-0" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    <li style={{ fontSize: '16px', fontWeight: 'bold', color: '#fff', letterSpacing: '1px' }}>
                      #BeTheForce
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="col-md-3 text-right" style={{ flex: '0 1 300px', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'center' }}>
                <div className="footersocial text-right" style={{ marginBottom: '12px' }}>
                  <div className="socials text-right" style={{ display: 'flex', gap: '10px' }}>
                    <a href="https://www.facebook.com/GOQiiLife" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook"></i></a>
                    <a href="https://twitter.com/goqii" target="_blank" rel="noopener noreferrer"><i className="fab fa-twitter"></i></a>
                    <a href="https://instagram.com/goqiilife" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a>
                    <a href="https://www.youtube.com/user/GOQii" target="_blank" rel="noopener noreferrer"><i className="fab fa-youtube"></i></a>
                  </div>
                </div>
                <div className="copyright text-right" style={{ color: '#7e7e7e', fontSize: '12px' }}>
                  <p style={{ margin: 0 }}>
                    2026 GOQii. All Rights Reserved
                  </p>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  let displayTime = timeLabel;
  if (!displayTime && dateTime) {
    const rel = formatRelativeDate(dateTime);
    const tm = formatClassTime(dateTime);
    displayTime = (rel || tm) ? `${rel} ${tm}`.trim() : dateTime;
  }
  const slotRemaining = slotDetails?.remainingSlots ?? (myPlan?.isExpired === "Y" ? 0 : 1);

  // Type badge colors
  const typeBadgeColors = {
    Yoga: "#e8f5e9",
    Cardio: "#fce4ec",
    Strengthening: "#e3f2fd",
  };

  return (
    <div className="cd-wrapper">
      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div className="cd-header" style={{ background: 'transparent', borderBottom: 'none' }}>
        <button className="cd-back-btn" onClick={() => navigate(-1)}>
          <i className="fa fa-angle-left" style={{ fontSize: "24px" }} />
        </button>
      </div>

      {/* ── Hero image (full bleed) ──────────────────────────────────────── */}
      <div className="cd-hero">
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
          alt="Class" 
          width={720}
          height={490}
          decoding="async"
          loading="eager"
          className="cd-hero-img"
        />
        <div className="cd-hero-overlay">
          <h1 className="cd-hero-title">{title}</h1>
          <p className="cd-hero-subtitle">
            With {coachName} • {displayTime}
          </p>
        </div>
        {/* Booked badge (if already booked) */}
        {isBooked && (
          <div className="cd-booked-badge" style={{ zIndex: 10 }}>✓ Booked</div>
        )}
      </div>

      {/* ── Content card overlapping hero ───────────────────────────────── */}
      <div className="cd-content-card">

        {/* Stats Row */}
        <div className="cd-stats-row">
          <div className="cd-stat-item">
            <div className="cd-stat-value">{duration}</div>
            <div className="cd-stat-label">DURATION</div>
          </div>
          <div className="cd-stat-item bordered">
            <div className="cd-stat-value">Beginner</div>
            <div className="cd-stat-label">LEVEL</div>
          </div>
          <div className="cd-stat-item">
            <div className="cd-stat-value">{type || "Yoga"}</div>
            <div className="cd-stat-label">TYPE</div>
          </div>
        </div>

        {/* About this class */}
        <h2 className="cd-section-title">About this class</h2>
        <p className="cd-description">
          Join this {type || "Yoga"} class live on GOQii PRO for a better and healthy Version of Yourself.
        </p>

        {/* Routine */}
        <h2 className="cd-section-title">Routine</h2>

        {/* Invite Friends */}
        <div className="cd-invite-row">
          <div className="cd-invite-label">
            <i className="fa fa-share-alt" style={{ fontSize: "12px", color: "#666" }} /> Invite Friends
          </div>
          <div className="cd-social-icon cd-social-whatsapp">
            <i className="fa fa-whatsapp" />
          </div>
          <div className="cd-social-icon cd-social-gmail">
            <i className="fa fa-envelope" style={{ fontSize: "14px" }} />
          </div>
          <div className="cd-social-icon cd-social-twitter">
            <i className="fa fa-twitter" />
          </div>
          <div className="cd-social-icon cd-social-facebook">
            <i className="fa fa-facebook" />
          </div>
        </div>

        {/* Spacer for sticky bottom bar */}
        <div style={{ height: 100 }} />
      </div>

      {/* ── Sticky bottom bar ───────────────────────────────────────────── */}
      <div className="cd-sticky-bar">
        <button
          className="cd-book-btn"
          onClick={handleBook}
          disabled={isBooked}
        >
          {isBooked ? "Already Booked" : "Book Pro Class"}
        </button>
      </div>

      {/* ── Booking modal ────────────────────────────────────────────────── */}
      <BookingModal
        classData={classData}
        open={bookModalOpen}
        onClose={() => setBookModalOpen(false)}
        onConfirmBook={handleConfirmBook}
        slotCount={slotRemaining}
      />

      {/* ── Payment checkout ─────────────────────────────────────────────── */}
      <PaymentCheckout
        plan={paymentPlan}
        open={payModalOpen}
        onClose={() => setPayModalOpen(false)}
        onSuccess={() => {
          toast.success("Payment successful! Booking class...");
          getMyPlan()
            .then((d) => setMyPlan(d?.data || d?.plan || d || null))
            .catch(() => {});
          getMySlotDetails()
            .then((d) => setSlotDetails(d?.data || d?.slots || d || null))
            .catch(() => {});
          bookProClassService(classId)
            .then(() => {
              bookClass(classId);
              toast.success("Booking confirmed!");
            })
            .catch((err) => {
              console.error("Auto booking failed after payment", err);
              if (process.env.REACT_APP_ENABLE_MOCK_FALLBACK === 'true') {
                bookClass(classId);
                toast.success("Booking confirmed! (Demo Mode)");
              } else {
                toast.error("Auto-booking failed. Please try booking manually.");
              }
            });
        }}
        onFailure={(err) => console.error("[Payment failed]", err)}
      />
    </div>
  );
}
