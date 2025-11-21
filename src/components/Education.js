import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { getData } from "../services/FetchNodeAdminServices";
//import { getData } from "./FetchNodeServices"; // Aapke custom API function

export default function Education() {
  const [education, setEducation] = useState([]);

  const fetchAllEducation = async () => {
  try {
    var response = await getData("education/display_all");
    console.log(response);  // <-- add this
    if (response.status) {
      setEducation(response.data);
    } else {
      Swal.fire({ icon: "error", text: response.message, toast: true });
    }
  } catch (error) {
    console.error(error);
    Swal.fire({ icon: "error", text: "Server error!", toast: true });
  }
};


  useEffect(() => {
    fetchAllEducation();
  }, []);

  return (
    <section
      id="education"
      style={{
        padding: "80px 20px",
        background: "linear-gradient(to bottom, #1c1c1c, #333)",
        color: "#f9f9f9",
        position: "relative",
      }}
    >
      <h1
        style={{
          fontSize: "2.5rem",
          marginBottom: "40px",
          textAlign: "center",
          color: "#f3a847",
        }}
      >
        Education Timeline
      </h1>
      <div style={{ position: "relative", margin: "0 auto", maxWidth: "800px" }}>
        {/* Timeline line */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "0",
            bottom: "0",
            width: "4px",
            background: "#f3a847",
            transform: "translateX(-50%)",
          }}
        ></div>

        {education.map((edu, index) => (
          <div
            key={edu.id}
            style={{
              position: "relative",
              display: "flex",
              flexDirection: index % 2 === 0 ? "row" : "row-reverse",
              marginBottom: "50px",
              alignItems: "center",
            }}
          >
            {/* Timeline node */}
            <div
              style={{
                width: "50px",
                height: "50px",
                background: "#fff",
                borderRadius: "50%",
                position: "absolute",
                left: "50%",
                transform: "translate(-50%, -50%)",
                zIndex: "2",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)",
              }}
            >
              {/* Icon agar hai to */}
            </div>

            {/* Content */}
            <div
              style={{
                width: "45%",
                background: "#262626",
                padding: "20px",
                borderRadius: "12px",
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.5)",
                textAlign: "center",
                zIndex: "1",
              }}
            >
              <h3 style={{ fontSize: "1.5rem", color: "#f3a847", marginBottom: "10px" }}>
                {edu.degree}
              </h3>
              <h4 style={{ fontSize: "1.3rem", color: "#f9f9f9", marginBottom: "10px" }}>
                {edu.institution}
              </h4>
              <p style={{ fontSize: "1rem", color: "#cfcfcf", marginBottom: "10px" }}>
                <strong>Duration:</strong> {edu.duration}
              </p>
              <p style={{ fontSize: "1rem", lineHeight: "1.6", color: "#d6d6d6", marginBottom: "20px" }}>
                {edu.description}
              </p>
              {edu.link && (
                <a
                  href={edu.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-block",
                    backgroundColor: "#f3a847",
                    color: "black",
                    padding: "10px 20px",
                    borderRadius: "25px",
                    textDecoration: "none",
                    fontWeight: "bold",
                  }}
                >
                  View Details
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
