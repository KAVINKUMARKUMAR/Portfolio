import React, { useState, useEffect } from "react";
import linkedinLogo from "../assets/icons/linkedin.png";
import github from "../assets/icons/social.png";
import instagram from "../assets/icons/icons8-instagram-120.png";
import { useNavigate } from "react-router-dom";
import profilePhoto from '../assets/profile/20250408_164144.jpg';
import { FaClock, FaCalendarAlt } from 'react-icons/fa';

const logos = [
  {
    id: 1,
    imgSrc: linkedinLogo,
    link: "https://www.linkedin.com/in/kavinkumar-k-b36a90313/",
    alt: "LinkedIn",
  },
  { id: 2, imgSrc: github, link: "https://github.com/KAVINKUMARKUMAR", alt: "GitHub" },
  { id: 3, imgSrc: instagram, link: "https://www.example3.com", alt: "Instagram" },
];

function pad(num) {
  return num < 10 ? "0" + num : num;
}

const generateTimeSlots = (is24H) => {
  let slots = [];
  const totalSlots = is24H ? 48 : 24;
  for (let i = 0; i < totalSlots; i++) {
    const hour = Math.floor(i / 2);
    const min = i % 2 === 0 ? "00" : "30";
    if (is24H) {
      slots.push(`${pad(hour)}:${min}`);
    } else {
      let hour12 = hour % 12 || 12;
      const period = hour >= 12 ? "pm" : "am";
      slots.push(`${hour12}:${min}${period}`);
    }
  }
  return slots;
};

const SlidingCard = ({ onClose }) => {
  const [selectedTab, setSelectedTab] = useState("quickConnect");
  const [animateIn, setAnimateIn] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [timeFormat24, setTimeFormat24] = useState(false);
  const [availableTimes, setAvailableTimes] = useState(generateTimeSlots(false));
  const [calendarState, setCalendarState] = useState({
    currentDate: new Date(),
    selectedDate: null,
  });
  const { currentDate, selectedDate } = calendarState;
  const [selectedTime, setSelectedTime] = useState(null);
  const [formDisabled, setFormDisabled] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    if (saved !== null) return saved === "true";
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Effect: apply dark or light theme when darkMode changes
  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode);
    document.body.classList.toggle('light-mode', !darkMode);
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  useEffect(() => setAnimateIn(true), []);

  useEffect(() => {
    setAvailableTimes(generateTimeSlots(timeFormat24));
  }, [timeFormat24]);

  useEffect(() => {
    if (showSuccess) {
      const id = setTimeout(() => {
        setAnimateIn(false);
        setTimeout(onClose, 400);
      }, 2500);
      return () => clearTimeout(id);
    }
  }, [showSuccess, onClose]);

  const navigate = useNavigate();

  const handleLogoClick = (link) => {
    window.open(link, "_blank", "noopener,noreferrer");
  };

  const getDaysInMonthGrid = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDayOfMonth = new Date(year, month, 1);
    const startDayIndex = firstDayOfMonth.getDay();
    const lastDayOfMonth = new Date(year, month + 1, 0);
    const totalDays = lastDayOfMonth.getDate();

    let calendarDays = [];
    for (let i = 0; i < 42; i++) {
      const dayNum = i - startDayIndex + 1;
      calendarDays.push(
        (dayNum < 1 || dayNum > totalDays) ? null : new Date(year, month, dayNum)
      );
    }
    return calendarDays;
  };

  const calendarDays = getDaysInMonthGrid(currentDate);
  const combinedDateTime = combineDateAndTime(
    calendarState.selectedDate,
    convertTo24Hour(selectedTime)
  );
  function combineDateAndTime(selectedDate, selectedTime24h) {
    if (!selectedDate || !selectedTime24h) return null;

    const [hours, minutes] = selectedTime24h.split(':').map(Number);

    const combined = new Date(selectedDate);
    combined.setHours(hours, minutes, 0, 0); // set hours, minutes, seconds, ms explicitly

    return combined;
  }


  const isFutureOrToday = (date) => {
    if (!date) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const checkDate = new Date(date);
    checkDate.setHours(0, 0, 0, 0);
    return checkDate >= today;
  };
  function formatTimeDisplay(time24h) {
      if (!time24h) return "";
      const [hourStr, minute] = time24h.split(':');
      let hour = parseInt(hourStr, 10);
      const ampm = hour >= 12 ? "PM" : "AM";
      hour = hour % 12 || 12;
      return `${hour}:${minute} ${ampm}`;
    }

  const isTimeInPast = (time) => {
    if (!selectedDate) return true;

    const now = new Date();
    const selDate = new Date(selectedDate);
    selDate.setHours(0, 0, 0, 0);

    if (selDate < now.setHours(0, 0, 0, 0)) return true;

    let hours, minutes;
    if (time.includes("am") || time.includes("pm")) {
      const match = time.match(/(\d+):(\d+)(am|pm)/i);
      if (!match) return true;
      hours = parseInt(match[1], 10);
      minutes = parseInt(match[2], 10);
      const ampm = match[3].toLowerCase();
      if (ampm === "pm" && hours !== 12) hours += 12;
      if (ampm === "am" && hours === 12) hours = 0;
    } else {
      const [h, m] = time.split(":");
      hours = parseInt(h, 10);
      minutes = parseInt(m, 10);
    }
    

    const slotTime = new Date(selDate);
    slotTime.setHours(hours, minutes, 0, 0);

    return slotTime <= now; // Disable any time same or earlier than now
  };

  const palette = {
    dark: {
      background: "#222",
      cardBg: "#000000f6",
      border: "#444",
      textPrimary: "#eee",
      text:"white",
      full:"#272727ff",
      textSecondary: "#cccccc",
      accent: "#595959ff",
      tab: "#444",
      tabSelected: "#111",
      inputBg: "#333",
      inputBorder: "#666",
      slotBg: "#353535",
      slotBorder: "#444",
      logoBg: "#272727",
    },
    light: {
      background: "#fff",
      cardBg: "#ffffffff",
      text:"black",
      full:"#d4d4d4ff",
      border: "#e3e3e3ff",
      textPrimary: "#181818",
      textSecondary: "#353535",
      accent: "#afafafff",
      tab: "#d6d6d6",
      tabSelected: "#afafaf",
      inputBg: "#e3e3e3ff",
      inputBorder: "#a9a7a7ff",
      slotBg: "#ececec",
      slotBorder: "#cfcfcf",
      logoBg: "#fff",
    }
  };
  const colors = darkMode ? palette.dark : palette.light;
  function getLocalDateString(date) {
    if (!date) return null;
    const year = date.getFullYear();
    const month = pad(date.getMonth() + 1); // Months 0-based in JS
    const day = pad(date.getDate());
    return `${year}-${month}-${day}`;
  }

  const timeSlotsContainerStyle = {
    flexGrow: 1,
    overflowY: 'auto',
    overflowX: 'hidden',
    maxHeight: 300,
    paddingRight: 8,
    scrollbarWidth: 'thin',
    scrollbarColor: 'rgba(102,102,102,0.5) transparent',
  };

  const handleDateSelect = (date) => {
    if (!isFutureOrToday(date)) return;
    setCalendarState({ ...calendarState, selectedDate: date });
    setSelectedTime(null);
  };

  const handleTimeSelect = (time) => {
    if (isTimeInPast(time)) {
      alert("Cannot select past time");
      return;
    }
    setSelectedTime(time);
    setSelectedTab("fillForm");
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (formDisabled) return;
    setFormDisabled(true);

    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      alert("Please fill all fields");
      setFormDisabled(false);
      return;
    }
    
    const time24h = convertTo24Hour(selectedTime);
    const payload = {
      name,
      email,
      message,
      date: getLocalDateString(calendarState.selectedDate),
      time: convertTo24Hour(selectedTime) || null,
    };

    if (calendarState.selectedDate) payload.date = calendarState.selectedDate.toISOString().slice(0, 10);
// Remove this, do NOT reassign payload.time:
// if (selectedTime) payload.time = selectedTime;  


    try {
      const response = await fetch("http://localhost:8000/api/messages/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        form.reset();
        setShowSuccess(true);
      } else {
        const errorData = await response.json();
        alert(`Error: ${JSON.stringify(errorData)}`);
      }
    } catch (error) {
      alert("Failed to send message. Try again later.");
      console.error("Error:", error);
    }
    setFormDisabled(false);
  };

  const changeMonth = (offset) => {
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + offset, 1);
    setCalendarState({ ...calendarState, currentDate: newDate });
  };

  const handleClose = () => {
    setAnimateIn(false);
    setTimeout(() => {
      navigate(-1);   // Go back to previous page in history
    }, 400);
  };
  function convertTo24Hour(time12h) {
    if (!time12h) return null;
    const [time, modifier] = [time12h.slice(0, -2), time12h.slice(-2)];
    let [hours, minutes] = time.split(':');

    if (hours === '12') {
      hours = '00';
    }

    if (modifier.toLowerCase() === 'pm') {
      hours = parseInt(hours, 10) + 12;
    }

    // Pad with zeros if needed
    hours = hours.toString().padStart(2, '0');
    minutes = minutes.padStart(2, '0');

    return `${hours}:${minutes}:00`;
  }

  const monthYearStr = currentDate.toLocaleString("default", { month: "long", year: "numeric" });
  console.log('selectedDate:', calendarState.selectedDate);

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={handleClose}
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: colors.full,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
        zIndex: 9999,
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <div
        className={`card ${animateIn ? "slide-in" : "slide-out"}`}
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: colors.cardBg,
          borderRadius: 12,
          minWidth: "60vw",
          maxHeight: "92vh",
          overflowY: "auto",
          padding: 24,
          color: colors.textPrimary,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {/* Heading */}
        <div style={{ textAlign: "center" }}>
          <div style={{ fontWeight: 500, fontSize: 12, color: "#888", marginBottom: 4 }}>CONTACT</div>
          <div style={{ fontWeight: 900, fontSize: 36, color: colors.text, marginBottom: 12 }}>Get in touch</div>
          {/* Logos container: only icons, clickable and open links */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 12,
              maxWidth: 150,
              margin: "0 auto 16px",
              flexWrap: "wrap",
            }}
          >
            {logos.map(({ id, imgSrc, link, alt }) => (
              <button
                key={id}
                onClick={() => handleLogoClick(link)}
                aria-label={`Open ${alt}`}
                title={`Open ${alt}`}
                style={{
                  borderRadius: "50%",
                  width: 30,
                  height: 30,
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                  color: "white",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: "white",
                }}
              >
                <img src={imgSrc} alt={alt} style={{ width: '100%', height: '100%', objectFit: "contain" }} />
              </button>
            ))}
          </div>
        </div>

        {/* Book a call / Fill a form tabs */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "2px",
            marginBottom: 24,
            userSelect: "none",
            backgroundColor: colors.text,
            borderRadius: 20,
            padding: 4,
            maxWidth: 320,
            margin: "auto",
            height: "40px"
          }}
        >
          {["quickConnect", "fillForm"].map((tab) => {
            const isSelected = selectedTab === tab;
            return (
              <div
                key={tab}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedTab(tab)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setSelectedTab(tab);
                }}
                style={{
                  flex: 1,
                  padding: "4px 0",
                  width: "280px",
                  borderRadius: isSelected ? 16 : 20,
                  cursor: "pointer",
                  fontWeight: isSelected ? "700" : "400",
                  fontSize: "16px",
                  textAlign: "center",
                  color: isSelected ? colors.text : colors.background,
                  backgroundColor: isSelected ? colors.background : "transparent",
                  border: isSelected ? "1px solid rgba(255,255,255,0.2)" : "none",
                  userSelect: "none",
                  transition: "all 0.3s ease",
                  fontFamily: "'Outfit', sans-serif",
                }}
                onMouseEnter={(e) => {
                  if (!isSelected) e.currentTarget.style.color = colors.background;
                }}
                onMouseLeave={(e) => {
                  if (!isSelected) e.currentTarget.style.color = colors.background;
                }}
              >
                {tab === "quickConnect" ? "Book a call" : "Fill a form"}
              </div>
            );
          })}
        </div>

        {/* Content section */}
        {showSuccess ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              minHeight: 340,
              color: "#1abc1a",
            }}
          >
            <div style={{ marginBottom: 20 }}>
              <svg width="56" height="56" viewBox="0 0 56 56">
                <circle cx="28" cy="28" r="27" fill="#e7ffe7" stroke="#1abc1a" strokeWidth="2" />
                <path
                  d="M15 29L25 39L41 21"
                  fill="none"
                  stroke="#1abc1a"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ strokeDasharray: 40, strokeDashoffset: 40, animation: "dash 0.8s ease forwards" }}
                />
                <style>{`@keyframes dash { to { stroke-dashoffset: 0; } }`}</style>
              </svg>
            </div>
            <h2 style={{ fontWeight: 700, fontSize: 24, marginBottom: 12 }}>Your message is sent!</h2>
            <div style={{ fontSize: 16, textAlign: "center", color: colors.text, marginBottom: 8 }}>
              We will reach you. Thank you.
            </div>
            <button
              onClick={handleClose}
              style={{
                marginTop: 24,
                padding: "8px 20px",
                borderRadius: 6,
                border: "none",
                backgroundColor: colors.text,
                color: colors.background,
                cursor: "pointer",
              }}
              aria-label="Close success message"
            >
              Close
            </button>
          </div>
        ) : selectedTab === "quickConnect" ? (
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap", justifyContent: "center" }}>
            <div
              style={{
                width: 240,
                fontSize: 14,
                display: "flex",
                flexDirection: "column",
                gap: 12,
                borderRight: "1px solid #ffffffff",
                paddingRight: 16,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <img
                  src={profilePhoto}
                  alt="Profile"
                  style={{ width: 40, height: 40, borderRadius: "50%" }}
                />
                <div style={{ fontWeight: "700", fontSize: 16, color:colors.text }}>KavinKumar Kumar</div>
              </div>
              <div style={{ fontWeight: "700", fontSize: 18, color:colors.text }}>30 Min Meeting</div>
              <div>
                <input  type="checkbox" checked readOnly /> <label style={{color:colors.text}}>Requires confirmation</label>
              </div>
              <div style={{ marginTop: 6, display: "flex", alignItems: "center", gap: 12, color:colors.text }}>
                <FaClock aria-label="clock" />
                {" "}30m
              </div>
              <div style={{ marginTop: 6, display: "flex", alignItems: "center", gap: 12, color:colors.text }}>
                <FaCalendarAlt aria-label="meet" />
                {" "}Google Meet
              </div>
            </div>
            {/* Calendar */}
            <div
              style={{
                backgroundColor: colors.cardBg,
                borderRadius: 8,
                padding: 16,
                width: 370,
                color: colors.textPrimary,
                userSelect: "none",
              }}
              aria-label="Select a date"
              role="group"
            >
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, color: colors.textPrimary }}>
                <button
                  onClick={() => changeMonth(-1)}
                  aria-label="Previous month"
                  style={{
                    backgroundColor: "transparent",
                    border: "none",
                    color: colors.textPrimary,
                    cursor: "pointer",
                    fontSize: 18,
                    fontWeight: "bold",
                  }}
                >
                  ‹
                </button>
                <div style={{ fontWeight: "bold", fontSize: 18, color: colors.textPrimary }}>{monthYearStr}</div>
                <button
                  onClick={() => changeMonth(1)}
                  aria-label="Next month"
                  style={{
                    backgroundColor: "transparent",
                    border: "none",
                    color: colors.textPrimary,
                    cursor: "pointer",
                    fontSize: 18,
                    fontWeight: "bold",
                  }}
                >
                  ›
                </button>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(7, 1fr)",
                  textAlign: "center",
                  gap: 4,
                  fontWeight: "600",
                  color: colors.textPrimary,
                  marginBottom: 8,
                }}
              >
                {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((day) => (
                  <div key={day}>{day}</div>
                ))}
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(7, 1fr)",
                  textAlign: "center",
                  gap: 4,
                  color: colors.textPrimary,
                }}
              >
                {calendarDays.map((date, idx) => {
                  const today = new Date();
                  const isSelected = date && selectedDate && date.toDateString() === selectedDate.toDateString();
                  const isToday = date && today.toDateString() === date.toDateString();
                  const disabled = !date || !isFutureOrToday(date);
                  return (
                    <div
                      key={idx}
                      onClick={() => !disabled && handleDateSelect(date)}
                      role="button"
                      tabIndex={!disabled ? 0 : -1}
                      aria-disabled={disabled}
                      aria-selected={isSelected}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !disabled) handleDateSelect(date);
                      }}
                      style={{
                        padding: 10,
                        borderRadius: 6,
                        cursor: disabled ? "default" : "pointer",
                        backgroundColor: isSelected ? "#919191ff" : isToday,
                        color: disabled ? "#7e7e7eff" : colors.textPrimary,
                        fontWeight: isSelected ? "700" : "normal",
                        userSelect: "none",
                      }}
                    >
                      {date ? date.getDate() : ""}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Time slots */}
            <div
              style={{
                width: 200,
                backgroundColor: colors.cardBg,
                borderRadius: 10,
                padding: 14,
                display: "flex",
                flexDirection: "column",
                color: colors.textPrimary,
                userSelect: "none",
                fontFamily: "sans-serif",
              }}
              aria-label="Select a time"
            >
              {/* Header */}
              <div style={{ marginBottom: 10, fontWeight: "600", fontSize: 15, color: colors.textPrimary }}>
                {selectedDate
                  ? selectedDate.toLocaleDateString(undefined, { weekday: "short", day: "numeric" })
                  : "Select date"}
              </div>

              {/* Format Toggle */}
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginBottom: 10 }}>
                <button
                  onClick={() => setTimeFormat24(false)}
                  aria-pressed={!timeFormat24}
                  style={{
                    backgroundColor: !timeFormat24 ? colors.text : "transparent",
                    border: "1px solid #cbcbcbff",
                    borderRadius: 6,
                    color: " #cbcbcbff",
                    padding: "4px 10px",
                    cursor: "pointer",
                    fontSize: 13,
                  }}
                >
                  12h
                </button>
                <button
                  onClick={() => setTimeFormat24(true)}
                  aria-pressed={timeFormat24}
                  style={{
                    backgroundColor: timeFormat24 ? colors.text : "transparent",
                    border: "1px solid #cbcbcbff",
                    borderRadius: 6,
                    color: " #cbcbcbff",
                    padding: "4px 10px",
                    cursor: "pointer",
                    fontSize: 13,
                  }}
                >
                  24h
                </button>
              </div>
              


              {/* Scrollable Time Slots */}
              <div style={timeSlotsContainerStyle} aria-label="Available time slots">
                {availableTimes
                  .filter((time) => !isTimeInPast(time))
                  .map((time) => (
                    <button
                      key={time}
                      onClick={() => handleTimeSelect(time)}
                      style={{
                        width: '100%', // full width
                        backgroundColor: colors.slotBg,
                        border: `1px solid ${colors.slotBorder}`,
                        borderRadius: 8,
                        color: colors.textPrimary,
                        padding: '10px 12px',
                        marginBottom: 8,
                        cursor: 'pointer',
                        fontSize: 14,
                        fontWeight: 500,
                        textAlign: 'center',
                        whiteSpace: 'nowrap',
                        transition: 'background-color 0.2s',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = colors.accent)}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = colors.slotBg)}
                    >
                      {time}
                    </button>
                  ))}
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Fill a Form */}
            <form
              onSubmit={handleSendMessage}
              style={{ maxWidth: 720, margin: "0 auto" }}
              className="contact-form"
            >
              <div style={{ display: "flex", gap: 16 }}>
                <div style={{ flexGrow: 1 }}>
                  <label htmlFor="name" style={{ color: colors.textPrimary }}>Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    disabled={formDisabled}
                    style={{
                      width: "100%",
                      padding: 8,
                      fontSize: 16,
                      borderRadius: 6,
                      border: `1px solid ${colors.inputBorder}`,
                      backgroundColor: formDisabled ? "#cacacaff" : colors.inputBg,
                      color: colors.textPrimary,
                    }}
                  />
                </div>
                <div style={{ flexGrow: 1 }}>
                  <label htmlFor="email" style={{ color: colors.textPrimary }}>Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="Enter your email"
                    disabled={formDisabled}
                    style={{
                      width: "100%",
                      padding: 8,
                      fontSize: 16,
                      borderRadius: 6,
                      border: `1px solid ${colors.inputBorder}`,
                      backgroundColor: formDisabled ? "#cacacaff" : colors.inputBg,
                      color: colors.textPrimary,
                    }}
                  />
                </div>
              </div>

              <div style={{ marginTop: 12 }}>
                <label htmlFor="message" style={{ color: colors.textPrimary }}>Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  placeholder="Enter your message"
                  disabled={formDisabled}
                  style={{
                    width: "100%",
                    padding: 8,
                    fontSize: 16,
                    borderRadius: 6,
                    border: `1px solid ${colors.inputBorder}`,
                    backgroundColor: formDisabled ? "#cacacaff" : colors.inputBg,
                    color: colors.textPrimary,
                    resize: "vertical",
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={formDisabled}
                style={{
                  marginTop: 16,
                  padding: "12px 24px",
                  borderRadius: 6,
                  border: "none",
                  backgroundColor: colors.text,
                  color: colors.background,
                  fontWeight: 700,
                  fontSize: 18,
                  cursor: formDisabled ? "default" : "pointer",
                  transition: "background-color 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  if (!formDisabled) e.currentTarget.style.backgroundColor = colors.text;
                }}
                onMouseLeave={(e) => {
                  if (!formDisabled) e.currentTarget.style.backgroundColor = colors.text;
                }}
              >
                {formDisabled ? "Sending..." : "Send Message"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default SlidingCard;
