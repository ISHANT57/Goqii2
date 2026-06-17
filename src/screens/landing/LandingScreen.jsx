/**
 * src/screens/landing/LandingScreen.jsx
 *
 * Root landing screen. Orchestrates all sub-components.
 * Fetches data from all 9 confirmed API endpoints.
 * Falls back to dummyData when API calls fail.
 *
 * Layout (top → bottom, matching screenshot):
 * 1. BannerSection       (fixed gradient hero)
 * 2. section.content     (white rounded card overlapping banner)
 *    a. NavTabBar         (category filter tabs)
 *    b. WeekCalendar      (Mon–Sun date strip)
 *    c. TimeFilter        (Morning / Evening)
 *    d. ClassList         (filtered class cards)
 *    e. PassSection       (horizontal plan cards)
 *    f. CurrentPassDetails (yellow bottom card)
 * 3. BookingModal        (overlay — on card book click)
 * 4. PaymentCheckout     (overlay — on Buy Now click)
 */
import React, { useState, useEffect, useCallback, useRef } from "react";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import "./landing.css";

// Sub-components
import HeroBannerCarousel  from "../../components/HeroBannerCarousel";
import NavTabBar           from "./components/NavTabBar";
import WeekCalendar        from "./components/WeekCalendar";
import TimeFilter          from "./components/TimeFilter";
import ClassList           from "./components/ClassList";
import PassSection         from "./components/PassSection";
import CurrentPassDetails  from "./components/CurrentPassDetails";
import BookingModal        from "./components/BookingModal";
import PaymentCheckout     from "./components/PaymentCheckout";

// Services
import { getAllProClasses, getProTypes, getTopProClasses, bookProClassService }  from "../../netwrokmanager/playservices/classService";
import { getProPlansWeb, getMyPlan, getMySlotDetails } from "../../netwrokmanager/playservices/planService";

// Dummy data fallbacks
import CLASS_AVAILABILITY from "../../data/classAvailability";
import DUMMY_PLANS    from "../../dummyData/plans";
import DUMMY_MY_PLAN  from "../../dummyData/myPlan";

// Toast notifications

// Toast notifications
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Utils
import { CLASS_TYPES, TIME_FILTERS } from "../../utils/constants";
import { ctEvent, CT_EVENTS }        from "../../utils/clevertap";
import { isClassBooked, bookClass }  from "../../utils/bookingState";
import { getMsUntilNextMidnight }    from "../../utils/dateHelpers";

export default function LandingScreen() {
  const { userId } = useParams();
  const navigate = useNavigate();

  const [searchParams, setSearchParams] = useSearchParams();

  // ── Data state ─────────────────────────────────────────────────────────────
  const [classes,  setClasses]  = useState([]);
  const [types,    setTypes]    = useState(null);
  const [banners,  setBanners]  = useState(null);
  const [plans,    setPlans]    = useState([]);
  const [myPlan,   setMyPlan]   = useState(null);
  const [slotDetails, setSlotDetails] = useState(null);

  // ── Loading state ───────────────────────────────────────────────────────────
  const [classesLoading, setClassesLoading] = useState(true);
  const [plansLoading,   setPlansLoading]   = useState(true);

  // ── Filter state ────────────────────────────────────────────────────────────
  const [selectedType, setSelectedType] = useState(CLASS_TYPES.ALL);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(null); // null = both

  // ── Modal & Booking state ───────────────────────────────────────────────────
  const [bookingClass,   setBookingClass]   = useState(null);
  const [paymentPlan,    setPaymentPlan]    = useState(null);
  const [bookModalOpen,  setBookModalOpen]  = useState(false);
  const [payModalOpen,   setPayModalOpen]   = useState(false);

  // ── Content section ref for scroll ──────────────────────────────────────────
  const contentRef = useRef(null);

  // ── Auto-update calendar at midnight ────────────────────────────────────────
  useEffect(() => {
    let timeoutId;
    const scheduleMidnightUpdate = () => {
      const ms = getMsUntilNextMidnight();
      timeoutId = setTimeout(() => {
        // Automatically select the new today's date at midnight and force re-render
        setSelectedDate(new Date());
        scheduleMidnightUpdate();
      }, ms);
    };
    scheduleMidnightUpdate();
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  // ── Fetch all data on mount ─────────────────────────────────────────────────
  useEffect(() => {
    if (userId) {
      sessionStorage.setItem("goqiiUserId", userId);
    }

    // Fire landing view CleverTap event
    ctEvent(CT_EVENTS.LANDING_VIEW, { userId });

    // Load types
    getProTypes()
      .then((data) => {
        const list = data?.data || data?.types || data;
        if (Array.isArray(list) && list.length) {
          // Attempt to map if objects
          const extractedTypes = list.map(t => typeof t === 'string' ? t : t.type || t.name).filter(Boolean);
          if (extractedTypes.length) setTypes(extractedTypes);
        }
      })
      .catch((err) => console.error("Failed to load types from API", err));

    // Load top classes (banners)
    getTopProClasses()
      .then((data) => {
        const list = data?.data || data?.classes || data;
        if (Array.isArray(list) && list.length) {
          setBanners(list);
        }
      })
      .catch((err) => console.error("Failed to load top classes from API", err));

    // Load classes
    setClassesLoading(true);
    getAllProClasses()
      .then((data) => {
        const list = data?.data || data?.classes || data || [];
        setClasses(Array.isArray(list) && list.length ? list : (process.env.REACT_APP_ENABLE_MOCK_FALLBACK === 'true' ? CLASS_AVAILABILITY : []));
      })
      .catch((err) => {
        console.error("Failed to load classes from API", err);
        if (process.env.REACT_APP_ENABLE_MOCK_FALLBACK === 'true') {
          console.warn("Using fallback data for CLASS_AVAILABILITY");
          toast.warning("Using fallback data. Live API unavailable.");
          setClasses(CLASS_AVAILABILITY);
        } else {
          toast.error("Failed to load classes");
          setClasses([]);
        }
      })
      .finally(() => setClassesLoading(false));

    // Load plans
    setPlansLoading(true);
    getProPlansWeb()
      .then((data) => {
        const list = data?.data || data?.plans || data || [];
        setPlans(Array.isArray(list) && list.length ? list : (process.env.REACT_APP_ENABLE_MOCK_FALLBACK === 'true' ? DUMMY_PLANS : []));
      })
      .catch((err) => {
        console.error("Failed to load plans from API", err);
        if (process.env.REACT_APP_ENABLE_MOCK_FALLBACK === 'true') {
          console.warn("Using fallback data for DUMMY_PLANS");
          toast.warning("Using fallback data. Live API unavailable.");
          setPlans(DUMMY_PLANS);
        } else {
          setPlans([]);
        }
      })
      .finally(() => setPlansLoading(false));

    // Load my plan
    getMyPlan()
      .then((data) => setMyPlan(data?.data || data?.plan || data || (process.env.REACT_APP_ENABLE_MOCK_FALLBACK === 'true' ? DUMMY_MY_PLAN : null)))
      .catch((err) => {
        console.error("Failed to load my plan from API", err);
        if (process.env.REACT_APP_ENABLE_MOCK_FALLBACK === 'true') {
          console.warn("Using fallback data for DUMMY_MY_PLAN");
          setMyPlan(DUMMY_MY_PLAN);
        } else {
          setMyPlan(null);
        }
      });

    getMySlotDetails()
      .then((data) => setSlotDetails(data?.data || data?.slots || data || null))
      .catch(() => setSlotDetails(null));
  }, [userId]);

  useEffect(() => {
    const paymentStatus = searchParams.get("payment");
    
    if (paymentStatus === "success") {
      toast.success("Payment successful! Plan activated.", { position: "bottom-center" });
      
      // Refresh myPlan & slotDetails
      getMyPlan()
        .then((data) => setMyPlan(data?.data || data?.plan || data || null))
        .catch(() => {});
      getMySlotDetails()
        .then((data) => setSlotDetails(data?.data || data?.slots || data || null))
        .catch(() => {});
        
      // Check if there was a pending booking class ID
      const pendingClassId = sessionStorage.getItem("goqiiPendingBookClassId");
      if (pendingClassId) {
        toast.info("Booking pending class...", { position: "bottom-center", autoClose: 1000 });
        bookProClassService(pendingClassId)
          .then(() => {
            bookClass(pendingClassId);
            toast.success("Booking confirmed!", { position: "bottom-center" });
            sessionStorage.removeItem("goqiiPendingBookClassId");
            // Refresh slots again
            getMySlotDetails()
              .then((data) => setSlotDetails(data?.data || data?.slots || data || null))
              .catch(() => {});
          })
          .catch((err) => {
            console.error("Failed to auto book pending class after payment", err);
            if (process.env.REACT_APP_ENABLE_MOCK_FALLBACK === 'true') {
              bookClass(pendingClassId);
              toast.success("Booking confirmed! (Demo Mode)", { position: "bottom-center" });
              sessionStorage.removeItem("goqiiPendingBookClassId");
            } else {
              toast.error("Auto-booking failed. Please try booking manually.", { position: "bottom-center" });
            }
          });
      }

      // Clean query params so toast doesn't show again on reload
      searchParams.delete("payment");
      searchParams.delete("planId");
      setSearchParams(searchParams, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  // ── Handlers ────────────────────────────────────────────────────────────────
  const handleSelectType = useCallback((type) => {
    setSelectedType(type);
    // Do NOT reset selectedDate — Angular keeps the selected date when type changes
  }, []);

  const handleSelectDate = useCallback((date) => {
    setSelectedDate((prev) => {
      // Toggle off if same date selected again
      if (prev && prev.toDateString() === date.toDateString()) return null;
      return date;
    });
  }, []);

  const handleSelectTime = useCallback((time) => {
    setSelectedTime((prev) => (prev === time ? null : time));
  }, []);

  const handleBook = useCallback((classData) => {
    ctEvent(CT_EVENTS.CLASS_BOOK_CLICK, { classId: classData.classId });
    setBookingClass(classData);
    setBookModalOpen(true);
  }, []);

  const handleConfirmBook = useCallback(
    async (classData) => {
      // 1. Check duplicate booking
      if (isClassBooked(classData.classId)) {
        toast.info("You have already booked this class.", {
          position: "bottom-center",
        });
        setBookModalOpen(false);
        return;
      }

      // 2. Check slots
      const remaining = slotDetails?.remainingSlots ?? (myPlan?.isExpired === "Y" ? 0 : 1);
      if (remaining <= 0) {
        setBookModalOpen(false);
        const selectedPlan = plans.length > 0 ? plans[0] : DUMMY_PLANS[0];
        sessionStorage.setItem("goqiiPendingBookClassId", classData.classId);
        navigate(`/payment/${userId}/${selectedPlan.planId}`);
      } else {
        setBookModalOpen(false);
        try {
          toast.info("Booking class...", { position: "bottom-center", autoClose: 1000 });
          await bookProClassService(classData.classId);
          
          bookClass(classData.classId);
          toast.success("Booking confirmed!", { position: "bottom-center" });
          
          // Refresh slot details
          getMySlotDetails()
            .then((data) => setSlotDetails(data?.data || data?.slots || data || null))
            .catch(() => {});
        } catch (err) {
          console.error("Booking API failed, trying fallback...", err);
          if (process.env.REACT_APP_ENABLE_MOCK_FALLBACK === 'true') {
            bookClass(classData.classId);
            toast.success("Booking confirmed! (Demo Mode)", { position: "bottom-center" });
          } else {
            toast.error("Failed to book class. Please try again.", { position: "bottom-center" });
          }
        }
      }
    },
    [slotDetails, myPlan, plans, userId, navigate]
  );

  const handleBuyNow = useCallback((plan) => {
    ctEvent(CT_EVENTS.PLAN_VIEW, { planId: plan.planId });
    navigate(`/payment/${userId}/${plan.planId}`);
  }, [userId, navigate]);

  const handleGetPass = useCallback(() => {
    const selectedPlan = plans.length > 0 ? plans[0] : (process.env.REACT_APP_ENABLE_MOCK_FALLBACK === 'true' ? DUMMY_PLANS[0] : null);
    if (selectedPlan) {
      navigate(`/payment/${userId}/${selectedPlan.planId}`);
    } else {
      toast.error("No plans available to purchase");
    }
  }, [userId, plans, navigate]);

  const handlePaySuccess = useCallback((response) => {
    // Refresh plan data after successful payment
    getMyPlan()
      .then((data) => setMyPlan(data?.data || data?.plan || data || myPlan))
      .catch(() => {});
    getMySlotDetails()
      .then((data) => setSlotDetails(data?.data || data?.slots || data || null))
      .catch(() => {});
  }, [myPlan]);

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <div className="wrapper">
      {/* ── 1. Banner ──────────────────────────────────────────────────────── */}
      <HeroBannerCarousel images={banners || undefined} />

      {/* ── 2. Content card (overlapping banner) ──────────────────────────── */}
      <section className="content" ref={contentRef}>
        {/* Navigation tab bar */}
        <NavTabBar
          selectedType={selectedType}
          onSelectType={handleSelectType}
          tabs={types || undefined}
        />

        {/* Week calendar */}
        <WeekCalendar
          selectedDate={selectedDate}
          onSelectDate={handleSelectDate}
          classes={classes}
        />

        {/* Morning / Evening filter */}
        <TimeFilter
          selectedTime={selectedTime}
          onSelectTime={handleSelectTime}
        />

        {/* Class list */}
        <ClassList
          classes={classes}
          loading={classesLoading}
          selectedType={selectedType}
          selectedDate={selectedDate}
          selectedTime={selectedTime}
          onBook={handleBook}
        />

        {/* Pro Class Pass section */}
        <PassSection
          plans={plans}
          loading={plansLoading}
          onBuyNow={handleBuyNow}
        />

        {/* Current pass / subscription status */}
        <CurrentPassDetails
          myPlan={myPlan}
          onGetPass={handleGetPass}
        />

        {/* Bottom padding */}
        <div style={{ height: 32 }} />
      </section>

      {/* ── 3. Booking modal ───────────────────────────────────────────────── */}
      <BookingModal
        classData={bookingClass}
        open={bookModalOpen}
        onClose={() => setBookModalOpen(false)}
        onConfirmBook={handleConfirmBook}
        slotCount={slotDetails?.remainingSlots ?? (myPlan?.isExpired === "Y" ? 0 : 1)}
      />

      {/* ── 4. Payment checkout ────────────────────────────────────────────── */}
      <PaymentCheckout
        plan={paymentPlan}
        open={payModalOpen}
        onClose={() => setPayModalOpen(false)}
        onSuccess={handlePaySuccess}
        onFailure={(err) => console.error("[Payment failed]", err)}
      />

      <ToastContainer autoClose={3000} hideProgressBar={true} />
    </div>
  );
}
