import React, { useState, useEffect } from "react";

function App() {
  const emptyform = {
    studentname: "",
    studentemail: "",
    topic: "React",
    rating: 0,
    feedback: "",
  };

  const [formdata, setFormdata] = useState(emptyform);
  const [feedbacks, setFeedbacks] = useState(() => {
    const savedData = localStorage.getItem("feedbacks");
    return savedData ? JSON.parse(savedData) : [];
  });

  useEffect(() => {
    localStorage.setItem("feedbacks", JSON.stringify(feedbacks));
  }, [feedbacks]);
  const submitdetails = (e) => {
    setFormdata({ ...formdata, [e.target.name]: e.target.value });
  };

  const submitHandler = (e) => {
    e.preventDefault();

    if (formdata.rating == 0) {
      alert("Please choose a rating.");
      return;
    }

    if (formdata.feedback.trim().length < 5) {
      alert("Feedback must be atleast 5 characters");
      return;
    }

    setFeedbacks([...feedbacks, { ...formdata, id: Date.now() }]);
    setFormdata(emptyform);
  };

  return (
    <div className="flex flex-col justify-start items-center min-h-screen bg-gray-100 gap-8 p-6">
      {/* Feedback Form */}
      <div className="border border-gray-300 bg-white shadow-xl shadow-gray-300 rounded-2xl p-8 flex flex-col gap-4 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-3">
          Feedback Form 📝
        </h1>

        <label className="w-full text-left font-semibold text-gray-700">
          Student Name:
        </label>

        <input
          type="text"
          placeholder="Enter your name"
          name="studentname"
          value={formdata.studentname}
          onChange={submitdetails}
          className="border border-gray-300 outline-none rounded-lg px-4 py-3 w-full focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <label className="w-full text-left font-semibold text-gray-700">
          Student Email:
        </label>

        <input
          type="text"
          placeholder="Enter your email"
          name="studentemail"
          value={formdata.studentemail}
          onChange={submitdetails}
          className="border border-gray-300 outline-none rounded-lg px-4 py-3 w-full focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <label className="w-full text-left font-semibold text-gray-700">
          Topic:
        </label>

        <select
          className="border border-gray-300 rounded-lg px-4 py-3 w-full outline-none focus:border-blue-500"
          name="topic"
          value={formdata.topic}
          onChange={submitdetails}
        >
          <option value="React">React</option>
          <option value="Javascript">Javascript</option>
          <option value="HTMLCSS">HTMLCSS</option>
        </select>

        <label className="w-full text-left font-semibold text-gray-700">
          Ratings:
        </label>

        <div className="flex flex-row gap-3 justify-center">
          {[1, 2, 3, 4, 5].map((num) => (
            <button
              className={`border p-3 rounded-lg w-12 font-semibold transition-all duration-200 ${
                formdata.rating === num
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-blue-100"
              }`}
              type="button"
              key={num}
              onClick={() => setFormdata({ ...formdata, rating: num })}
            >
              {num}
            </button>
          ))}
        </div>

        <label className="w-full text-left font-semibold text-gray-700">
          Feedback:
        </label>

        <textarea
          className="border border-gray-300 outline-none rounded-lg px-4 py-3 w-full resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          rows="4"
          placeholder="Write your feedback here..."
          onChange={submitdetails}
          name="feedback"
          value={formdata.feedback}
        ></textarea>

        <button
          className="bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-md hover:shadow-lg"
          onClick={submitHandler}
          type="button"
        >
          Submit Feedback
        </button>
      </div>

      {/* Submitted Feedback */}
      <div className="flex flex-col gap-5 w-full max-w-md">
        {feedbacks.map((f) => (
          <div
            key={f.id}
            className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg shadow-gray-200 hover:shadow-xl transition-all duration-200"
          >
            <p className="text-xs text-gray-400 mb-3">ID: {f.id}</p>

            <h3 className="text-lg font-bold text-gray-800">{f.studentname}</h3>

            <p className="text-sm text-gray-500 mb-3">{f.studentemail}</p>

            <p className="text-blue-600 font-semibold mb-2">
              {f.topic} - {f.rating}/5 ⭐
            </p>

            <p className="text-gray-700">{f.feedback}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
