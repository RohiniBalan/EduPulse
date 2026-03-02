import { FaUser } from "react-icons/fa";
import { FaUserGraduate } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";
import { useEffect, useState } from "react";

const testimonial = [
  {
    tName: "Rohini",
    sName: "Kaviprasath",
    tReview:
      "EduPulse has completely simplified my daily teaching workflow. From live sessions to quizzes and attendance, everything is organized in one dashboard!.",
    sReview:
      "The platform is very user-friendly and smooth. I can attend live classses, check my attendance, and see quiz results. instantly. It makes learnig structured and stress-free!",
  },
  {
    tName: "Kaviya",
    sName: "Deepak",
    tReview:
      "EduPulse has completely simplified my daily teaching workflow. From live sessions to quizzes and attendance, everything is organized in one dashboard!.",
    sReview:
      "I really like how easy it is to join classes and attempt quizzes. The instantly results and progress tracking motivate me to perform better evey time!",
    },
  {
    tName: "Swetha",
    sName: "Tharaneesh",
    tReview:
      "EduPulse has transformed the way I manage my classroom. The dashboard gives me clear insights into student performance, and conducting quizzes has never been the seamless. It truly enhances productivity!",
    sReview:
      "This platform makes learning interactive and organized. I can easily track my attendance, review quiz results, and stay updated with class acticities. It keeps me more disciplined and engaged.",

    },
];


function Testimonial() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonial.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="pt-4 pb-5 container" id="testimonials">
      <h3 className="text-center">Testimonials</h3>
      <div className="d-flex justify-content-evenly my-5">
        <div className="border testi-card p-4">
          <div className="d-flex gap-4">
            <FaUserGraduate className="user-icon border p-2 rounded-pill bg-light" />
            <div className="">
              <FaStar className="star-icon" />
              <FaStar className="star-icon" />
              <FaStar className="star-icon" />
              <FaStar className="star-icon" />
              <FaStar className="star-icon" />
              <h5 className="pt-1">{testimonial[index].tName}</h5>
              <p>Teacher</p>
            </div>
          </div>
          <div>
            <p>"{testimonial[index].tReview}"</p>
          </div>
        </div>
        <div className="border testi-card p-4">
          <div className="d-flex gap-4">
            <FaUser className="user-icon user border p-2 rounded-pill bg-light" />
            <div className="">
              <FaStar className="star-icon" />
              <FaStar className="star-icon" />
              <FaStar className="star-icon" />
              <FaStar className="star-icon" />
              <FaStar className="star-icon" />
              <h5 className="pt-1">{testimonial[index].sName}</h5>
              <p>Student</p>
            </div>
          </div>
          <div>
            <p>
              "{testimonial[index].sReview}"
            </p>
          </div>
        </div>
      </div>

      <div className="controls">
        {testimonial.map((_,i)=>(
          <button key={i} className={i === index ? "active" : ""} onClick={()=> setIndex(i)}/>
        ))}
      </div>
    </div>
  );
}

export default Testimonial;
