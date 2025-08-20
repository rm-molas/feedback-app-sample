import { useState, useEffect } from "react";
import { db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";

export default function App() {
  const [mood, setMood] = useState("");        // happy or sad
  const [reasons, setReasons] = useState("");  // text if sad
  const [submitted, setSubmitted] = useState(false);
  const [countdown, setCountdown] = useState(3); // 3 seconds countdown

  // Save feedback to Firestore
  const handleSubmit = async () => {
    try {
      await addDoc(collection(db, "feedbacks"), {
        mood,
        reasons: reasons || "",
        createdAt: new Date(),
      });
      setSubmitted(true);
      setCountdown(3);
    } catch (e) {
      console.error("❌ Error saving feedback:", e);
    }
  };

  // Countdown + reset screen
  useEffect(() => {
    if (submitted) {
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            setSubmitted(false);
            setMood("");
            setReasons("");
            return 3;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [submitted]);

  // Thank you screen
  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-green-50">
        <h1 className="text-4xl font-bold text-green-700 text-center mb-6">
          ✅ Thank you for your feedback!
        </h1>
        <p className="text-lg text-gray-600">
          Returning to Rate Screen in <span className="font-bold">{countdown}</span> seconds...
        </p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-6">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-10 flex flex-col items-center">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-10">
          Rate Our Service
        </h1>

        {/* Mood buttons */}
        <div className="flex space-x-16 mb-10">
          <div className="flex flex-col items-center">
            <button
              onClick={() => {
                setMood("happy");
                handleSubmit(); // auto submit on happy
              }}
              className={`text-8xl transition-transform transform hover:scale-125 ${
                mood === "happy" ? "scale-125 text-yellow-500" : ""
              }`}
            >
              🙂 {/* Replace with gif if needed */}
            </button>
            <span className="mt-4 text-xl font-semibold text-gray-700">
              Satisfied
            </span>
          </div>

          <div className="flex flex-col items-center">
            <button
              onClick={() => setMood("sad")}
              className={`text-8xl transition-transform transform hover:scale-125 ${
                mood === "sad" ? "scale-125 text-red-500" : ""
              }`}
            >
              🙁
            </button>
            <span className="mt-4 text-xl font-semibold text-gray-700">
              Dissatisfied
            </span>
          </div>
        </div>

        {/* If sad, show textarea */}
        {mood === "sad" && (
          <>
            <textarea
              placeholder="Tell us why..."
              value={reasons}
              onChange={(e) => setReasons(e.target.value)}
              className="w-full p-4 border rounded-xl text-lg mb-6 shadow-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              onClick={handleSubmit}
              className="w-full py-4 bg-blue-600 text-white rounded-xl text-2xl font-bold hover:bg-blue-700 shadow-lg transition-all"
            >
              Submit Feedback
            </button>
          </>
        )}
      </div>
    </div>
  );
}
