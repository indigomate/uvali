"use client";
import { useState } from "react";
import { Bell, Check, Heart, Signal, Wifi, X } from "lucide-react";

export function PhoneChrome({
  saved,
  onSaved,
}: {
  saved: boolean;
  onSaved: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  return (
    <>
      <div
        className="iphone-status" role="img"
        aria-label="Example iPhone status: 9:41, full signal, Wi-Fi connected, battery gauge mostly full"
      >
        <b>9:41</b>
        <div className="status-indicators" aria-hidden="true">
          <Signal strokeWidth={2.5} />
          <Wifi strokeWidth={2.5} />
          <span className="status-battery">
            <i />
          </span>
        </div>
      </div>
      <div className="phone-toolbar">
        <span className="phone-toolbar-market">
          ZA <i /> South Africa
        </span>
        <button
          className="phone-bell"
          aria-label={
            open ? "Close sample notifications" : "Open sample notifications"
          }
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <Bell strokeWidth={1.8} />
          {!dismissed && <i aria-hidden />}
        </button>
      </div>
      {open && (
        <section
          className="phone-notifications"
          aria-label="Sample notifications"
        >
          <div className="notification-heading">
            <strong>Notifications</strong>
            <button
              aria-label="Close notifications"
              onClick={() => setOpen(false)}
            >
              <X />
            </button>
          </div>
          <small className="notification-example">
            PREVIEW · SAMPLE MESSAGES
          </small>
          {!dismissed ? (
            <div className="notification-message">
              <span className="notification-logo">u</span>
              <div>
                <small>
                  UVALI <span>now</span>
                </small>
                <strong>
                  {saved ? "Your good find is saved" : "A little more knowing"}
                </strong>
                <p>
                  {saved
                    ? "Keep the offer details together, ready to revisit."
                    : "Discover promotions across the categories you care about."}
                </p>
              </div>
              <button
                className="notification-dismiss"
                aria-label="Dismiss sample notification"
                onClick={() => setDismissed(true)}
              >
                <X />
              </button>
            </div>
          ) : (
            <div className="notification-empty">
              <Check />
              <p>You’re all caught up.</p>
            </div>
          )}
          <button
            className="notification-action"
            onClick={() => {
              setOpen(false);
              onSaved();
            }}
          >
            <Heart />
            View saved offers
          </button>
        </section>
      )}
    </>
  );
}


