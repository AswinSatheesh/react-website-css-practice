import React from "react";
import "./Courses.css";
import ai from "../../../assets/img/ai.png";
import sd from "../../../assets/img/sd.png";
import dg from "../../../assets/img/dg.png";
import hacking from "../../../assets/img/hacking.png";

export default function Courses() {
  const courseData = [
    {
      title: "AI Development",
      Desc: "Master AI Development",
      img: ai,
    },
    {
      title: "DIGITAL MARKET",
      Desc: "Master Digital Market Development",
      img: dg,
    },
    {
      title: "CYBER SECURITY",
      Desc: "Master CYBER SECURITY Development",
      img: hacking,
    },
    {
      title: "SOFTWARE DEVELOPMENT",
      Desc: "Master SOFTWARE Development",
      img: sd,
    },
  ];
  return (
    <div className="container course-container">
      <div className="course-top">
        <h2>Our Free Courses</h2>
        <p className="course-top-desc">
          Want to Get More Opportunities!. You are in the Right Place.
        </p>
        <div className="course-wrapper">
          {courseData.map((course, index) => (
            <div className="course-item" key={index}>
              <span className="course-icon">
                <img src={course.img} alt="" />
              </span>
              <div className="course-content">
                <h4>{course.title}</h4>
                <p>{course.Desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
