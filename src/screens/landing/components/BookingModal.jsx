/**
 * src/screens/landing/components/BookingModal.jsx
 *
 * Class booking confirmation modal.
 * Opens when user clicks "Book" on a ClassCard.
 * Shows class details + Book/Cancel actions.
 * Calls payment flow if slot purchase is needed.
 */
import React from "react";
import { formatRelativeDate, formatClassTime } from "../../../utils/dateHelpers";

export default function BookingModal({ classData, open, onClose, onConfirmBook, slotCount }) {
  if (!open || !classData) return null;

  const {
    title,
    coachName,
    dateTime,
    timeLabel,
    duration,
    imageUrl,
  } = classData;

  const displayTime = timeLabel || `${formatRelativeDate(dateTime)} ${formatClassTime(dateTime)}`;
  const hasSlots = slotCount > 0;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.5)",
          zIndex: 100,
        }}
      />

      {/* Bottom sheet modal */}
      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 101,
          backgroundColor: "#fff",
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          padding: "20px 16px 32px",
          fontFamily: '"Open Sans", sans-serif',
        }}
      >
        {/* Drag handle */}
        <div
          style={{
            width: 40,
            height: 4,
            backgroundColor: "#cfd8dc",
            borderRadius: 2,
            margin: "0 auto 16px",
          }}
        />

        {/* Class image */}
        <img
          src={`/images/${title}.jpg`}
          onError={(e) => {
            if (e.target.src.includes('/images/')) {
              e.target.src = imageUrl;
            } else {
              e.target.onerror = null;
              // Fallback to empty or placeholder if needed, though imageUrl usually handles it
            }
          }}
          alt={title}
          width={720}
          height={490}
          decoding="async"
          loading="eager"
          style={{
            width: "100%",
            height: 140,
            objectFit: "cover",
            borderRadius: 10,
            marginBottom: 12,
          }}
        />

        {/* Class title */}
        <div
          style={{
            fontWeight: 700,
            fontSize: 16,
            color: "#1f3351",
            marginBottom: 4,
          }}
        >
          {title}
        </div>

        {/* Coach */}
        <div style={{ fontSize: "13px", color: "#767676", marginBottom: 4 }}>
          {coachName}
        </div>

        {/* Time + duration */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: "13px",
            color: "#4f5a6a",
            marginBottom: 16,
          }}
        >
          <span>{displayTime}</span>
          <i className="fa fa-circle" style={{ fontSize: 4 }} />
          <span>{duration}</span>
        </div>

        {/* Slot warning */}
        {!hasSlots && (
          <div
            style={{
              backgroundColor: "#fff3cd",
              borderRadius: 8,
              padding: "8px 12px",
              fontSize: "3vw",
              color: "#856404",
              marginBottom: 12,
            }}
          >
            You have no remaining slots. Purchase a plan to book this class.
          </div>
        )}

        {/* Action buttons */}
        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={onClose}
            style={{
              flex: 1,
              padding: "10px 0",
              border: "1px solid #cfd8dc",
              borderRadius: 20,
              background: "#fff",
              color: "#333",
              fontFamily: '"Open Sans", sans-serif',
              fontWeight: 600,
              fontSize: 14,
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
          <button
            onClick={() => onConfirmBook && onConfirmBook(classData)}
            style={{
              flex: 2,
              padding: "10px 0",
              border: "none",
              borderRadius: 20,
              background: "#00a860",
              color: "#fff",
              fontFamily: '"Open Sans", sans-serif',
              fontWeight: 700,
              fontSize: 14,
              cursor: "pointer",
            }}
          >
            {hasSlots ? "Confirm Booking" : "Get a Pass"}
          </button>
        </div>
      </div>
    </>
  );
}
