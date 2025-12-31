"use client";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Terminal } from "lucide-react";

export default function ActivityFeed() {
  const container = useRef(null);
  const [logs, setLogs] = useState([
    { id: 1, text: "Felix clocked in", time: "9:00 AM" },
    { id: 2, text: "Aria started break", time: "10:15 AM" },
  ]);

  // useGSAP is cleaner than useEffect for animations
  useGSAP(
    () => {
      // Animate every item with class .log-item
      gsap.from(".log-item", {
        x: -30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.5,
        ease: "back.out(1.7)",
      });
    },
    { dependencies: [logs], scope: container }
  );

  const addLog = () => {
    const newLog = {
      id: Date.now(),
      text: "New Activity Detected",
      time: "Just now",
    };
    setLogs([newLog, ...logs]); // Add to the top
  };

  return (
    <div
      ref={container}
      className="p-6 bg-gray-50 rounded-xl border border-gray-200"
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold flex items-center gap-2">
          <Terminal size={18} /> Live Activity
        </h3>
        <button
          onClick={addLog}
          className="text-xs bg-indigo-600 text-white px-3 py-1 rounded-full hover:bg-indigo-700 transition-colors"
        >
          Simulate Event
        </button>
      </div>

      <div className="space-y-3">
        {logs.map((log) => (
          <div
            key={log.id}
            className="log-item p-3 bg-white rounded-lg shadow-sm border border-gray-100 flex justify-between"
          >
            <span className="text-sm text-gray-700">{log.text}</span>
            <span className="text-xs text-gray-400">{log.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
