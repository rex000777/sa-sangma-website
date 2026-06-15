import React, { memo } from "react";
import { MapPin, Phone, Clock } from "lucide-react";
import { Reveal } from "./Reveal";

export const Contact = memo(function Contact() {
  return (
    <section id="contact" className="section" style={{ background: "#141210" }} aria-labelledby="contact-heading">
      <div className="container">
        <div className="grid-responsive grid-2" style={{ gap: "64px" }}>
          
          <Reveal>
            <div>
              <span className="eyebrow">Communication &amp; Logistics</span>
              <h2 id="contact-heading" className="f-serif" style={{ fontSize: "2.5rem", fontWeight: 700, color: "#f3ede3", marginBottom: "40px" }}>
                Procurement Communication Desk
              </h2>
              
              <div style={{ display: "grid", gap: "36px" }}>
                {/* Location Card */}
                <div style={{ display: "flex", gap: "24px", alignItems: "flex-start" }}>
                  <div className="icon-container" style={{ margin: 0, width: "48px", height: "48px" }}>
                    <MapPin size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="f-sans" style={{ color: "#c8a46a", fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: "6px" }}>
                      Physical Location
                    </h3>
                    <p className="f-sans" style={{ color: "#d8d0c2", fontSize: "15px", lineHeight: 1.6, fontWeight: 300 }}>
                      Kharkutta Bazar, Near MeECL Operational Center,<br />
                      North Garo Hills District, Meghalaya 794110
                    </p>
                  </div>
                </div>

                {/* Telephone Routing Card */}
                <div style={{ display: "flex", gap: "24px", alignItems: "flex-start" }}>
                  <div className="icon-container" style={{ margin: 0, width: "48px", height: "48px" }}>
                    <Phone size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="f-sans" style={{ color: "#c8a46a", fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: "6px" }}>
                      Direct Support Channels
                    </h3>
                    <p className="f-sans" style={{ color: "#f3ede3", fontSize: "16px", fontWeight: 500 }}>
                      <a href="tel:+918638215252" style={{ color: "inherit", textDecoration: "none" }}>
                        +91 86382 15252
                      </a>
                    </p>
                  </div>
                </div>

                {/* Operating Matrix Timelines */}
                <div style={{ display: "flex", gap: "24px", alignItems: "flex-start" }}>
                  <div className="icon-container" style={{ margin: 0, width: "48px", height: "48px" }}>
                    <Clock size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="f-sans" style={{ color: "#c8a46a", fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: "6px" }}>
                      Availability Matrix
                    </h3>
                    <p className="f-sans" style={{ color: "#d8d0c2", fontSize: "15px", fontWeight: 300, lineHeight: 1.6 }}>
                      Monday — Saturday: 09:00 AM – 06:00 PM PST <br />
                      <span style={{ color: "#7a4040", fontWeight: 500 }}>Sundays: Operational Offline Lockout</span>
                    </p>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: "48px" }}>
                <a href="tel:+918638215252" className="btn-primary">
                  Initiate Line Connection
                </a>
              </div>
            </div>
          </Reveal>

          {/* Fully Integrated Semantic Geolocation Iframe Sandbox Panel */}
          <Reveal delay={0.15}>
            <div style={{ height: "100%", minHeight: "380px", border: "1px solid rgba(200, 164, 106, 0.15)", background: "#0d0c0a" }}>
              <iframe
                title="SA Sangma Corporate Facility Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3572.3323062601955!2d90.8351532!3d25.9575121!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3758b76a6d655555%3A0x2db4bd91bbf43bb4!2sKharkutta%20Bazar!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(1) contrast(1.1) invert(0.92)" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
});