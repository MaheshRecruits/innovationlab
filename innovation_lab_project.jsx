import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

export default function CandidateQuestApp() {
  const badgeLevels = [
    { threshold: 20, label: "Bronze Explorer", color: "#cd7f32" },
    { threshold: 40, label: "Silver Adventurer", color: "#c0c0c0" },
    { threshold: 70, label: "Gold Challenger", color: "#ffd700" },
    { threshold: 100, label: "Platinum Master", color: "#e5e4e2" }
  ];

  const getBadge = (points) => {
    let earned = null;
    badgeLevels.forEach((b) => {
      if (points >= b.threshold) earned = b;
    });
    return earned;
  };

  const stages = [
    {
      id: "talent-screen",
      title: "Talent Screen",
      tasks: [
        { label: "Read the JD clearly", points: 5, link: "https://job-boards.greenhouse.io/tide/jobs/6481546003" },
        { label: "Read 'About the Company' file", points: 5, link: "https://example.com/about-company" },
        { label: "Life@Tide", points: 5, link: "https://www.linkedin.com/company/tide-banking/life/11c70b81-ce35-4fb9-b0f7-f25adaedf814/" }
      ]
    },
    {
      id: "live-coding",
      title: "Live Coding Interview",
      tasks: [
        { label: "Read Prep Guide", points: 5, link: "https://example.com/prep-guide" },
        { label: "Read JD again", points: 5, link: "https://example.com/jd" },
        { label: "Learn About the Team", points: 5, link: "https://example.com/team" },
        { label: "Watch interview prep videos", points: 5, link: "https://www.youtube.com/watch?v=wSDyiEjhp8k" }
      ]
    },
    {
      id: "hm-interview",
      title: "Hiring Manager Interview",
      tasks: [
        { label: "Read the HM Prep Guide", points: 7, link: "https://example.com/hm-guide" },
        { label: "Know about the business", points: 8, link: "https://example.com/business" }
      ]
    },
    {
      id: "offer",
      title: "Offer Stage",
      tasks: [
        { label: "Read ESOP Structure", points: 10, link: "https://example.com/esop" },
        { label: "Understand Compensation", points: 8, link: "https://example.com/compensation" },
        { label: "Review Benefits Structure", points: 7, link: "https://example.com/benefits" }
      ]
    },
    {
      id: "post-offer",
      title: "Post Offer",
      tasks: [
        { label: "Connect with the Team", points: 5, link: "https://example.com/connect-team" },
        { label: "Read Company Newsletter", points: 5, link: "https://example.com/newsletter" }
      ]
    }
  ];

  const [completedStages, setCompletedStages] = useState([]);
  const [completedTasks, setCompletedTasks] = useState({});
  const [totalPoints, setTotalPoints] = useState(0);

  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const prevBadgeRef = useRef(null);

  const faqs = [
    { question: "How do I complete a task?", answer: "Click the 'Complete' button next to the task once you have finished it." },
    { question: "How do I unlock stages?", answer: "Complete all tasks in the previous stage to unlock the next stage." },
    { question: "What are badges?", answer: "Badges are rewards you earn as you accumulate points by completing tasks." },
    { question: "How can I open a link?", answer: "Click the 'Open' button next to each task to view resources in a new tab." }
  ];

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { type: 'user', text: input }]);
    const faq = faqs.find(f => f.question.toLowerCase() === input.toLowerCase());
    const answer = faq ? faq.answer : "Sorry, I don't have an answer for that. Try asking a different question.";
    setMessages(prev => [...prev, { type: 'bot', text: answer }]);
    setInput("");
  };

  useEffect(() => {
    const newBadge = getBadge(totalPoints);
    const prevBadge = prevBadgeRef.current;
    if (newBadge && (!prevBadge || prevBadge.label !== newBadge.label)) {
      confetti({ particleCount: 250, spread: 160, startVelocity: 60, scalar: 1.2, origin: { y: 0.6 } });
      prevBadgeRef.current = newBadge;
    }
  }, [totalPoints]);

  const completeTask = (stageId, taskIndex, task) => {
    const key = `${stageId}-${taskIndex}`;
    setCompletedTasks(prev => prev[key] ? prev : { ...prev, [key]: true });
    setTotalPoints(p => p + task.points);
  };

  const isStageUnlocked = index => index === 0 || completedStages.includes(stages[index - 1].id);

  const completeStage = stage => {
    const allTasksCompleted = stage.tasks.every((task, i) => completedTasks[`${stage.id}-${i}`]);
    if (allTasksCompleted && !completedStages.includes(stage.id)) {
      setCompletedStages(prev => [...prev, stage.id]);
      confetti({ particleCount: 400, spread: 200, startVelocity: 70, ticks: 300, origin: { y: 0.6 } });
    }
  };

  const progressPercent = Math.round((completedStages.length / stages.length) * 100);
  const badge = getBadge(totalPoints);

  return (
    <div className="min-h-screen bg-gray-100 p-6 relative">
      <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold mb-2">
        Candidate Experience Quest
      </motion.h1>

      <p className="mb-6 text-lg">Complete tasks, earn points, unlock badges, and progress through the journey!</p>

      {/* Progress + Badge */}
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="mb-6 p-4 bg-white shadow rounded-xl max-w-md">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-semibold">Total Points: {totalPoints}</h2>
          <div className="text-sm text-gray-500">Progress: {progressPercent}%</div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <motion.div initial={{ width: 0 }} animate={{ width: `${progressPercent}%` }} transition={{ duration: 0.6 }} className="h-3 bg-gradient-to-r from-purple-600 to-indigo-500" />
        </div>
        {badge && <div className="mt-4 text-center"><span className="text-lg font-bold" style={{ color: badge.color }}>{badge.label}</span></div>}
      </motion.div>

      {/* Stage List */}
      <div className="flex w-full overflow-x-auto gap-4 mb-8 p-2">
        {stages.map((stage, i) => (
          <motion.div key={stage.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className={`px-4 py-3 rounded-xl text-white shadow min-w-[150px] text-center ${completedStages.includes(stage.id) ? "bg-green-600" : isStageUnlocked(i) ? "bg-indigo-600" : "bg-gray-400"}`}>
            {stage.title}
          </motion.div>
        ))}
      </div>

      {/* Tasks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {stages.map((stage, idx) => {
          const unlocked = isStageUnlocked(idx);
          const stageDone = completedStages.includes(stage.id);
          return (
            <motion.div key={stage.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className={`bg-white p-5 rounded-2xl shadow-md transform transition-all ${stageDone ? "opacity-80 scale-95" : "hover:scale-105"}`}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xl font-bold">{stage.title}</h3>
                <div className="text-sm text-gray-600">{stage.tasks.length} tasks</div>
              </div>

              {unlocked ? (
                <ul className="ml-0 mb-4 text-gray-700 space-y-2">
                  {stage.tasks.map((task, index) => {
                    const key = `${stage.id}-${index}`;
                    const done = !!completedTasks[key];
                    return (
                      <li key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <div className="font-medium">
                            {task.label}
                            <button
                              onClick={() => window.open(task.link, "_blank")}
                              className="ml-2 px-2 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700"
                            >Open</button>
                          </div>
                          <div className="text-sm text-gray-500">{task.points} pts</div>
                        </div>
                        <div>
                          {done ? (
                            <span className="text-green-600 font-semibold">Done ✔</span>
                          ) : (
                            <button onClick={() => completeTask(stage.id, index, task)} className="px-3 py-1 bg-purple-600 text-white rounded-lg hover:bg-purple-700">Complete</button>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="mb-4 p-4 bg-gray-50 rounded-lg text-gray-500">Complete the previous stage to unlock tasks.</div>
              )}

              <div className="flex items-center justify-between">
                {stageDone ? (
                  <div className="text-green-600 font-semibold">Stage Completed ✔</div>
                ) : (
                  <>
                    <button
                      onClick={() => completeStage(stage)}
                      disabled={!unlocked || !stage.tasks.every((_, i) => completedTasks[`${stage.id}-${i}`])}
                      className={`px-4 py-2 rounded-xl text-white ${unlocked && stage.tasks.every((_, i) => completedTasks[`${stage.id}-${i}`]) ? "bg-indigo-600 hover:bg-indigo-700" : "bg-gray-400 cursor-not-allowed"}`}
                    >Complete Stage</button>
                    <div className="text-sm text-gray-500">{unlocked ? "Ready to complete when all tasks are done" : "Locked"}</div>
                  </>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Floating Chatbot Button */}
      <button
        className="fixed bottom-6 right-6 bg-indigo-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-indigo-700 z-50"
        onClick={() => setChatOpen(!chatOpen)}
      >
        {chatOpen ? "Close Chat" : "Chat"}
      </button>

      {/* Chatbot Panel Docked Above Footer */}
      {chatOpen && (
        <div className="fixed bottom-24 right-6 w-80 bg-white shadow-lg rounded-xl p-4 z-50 flex flex-col">
          <h3 className="text-lg font-bold mb-2">Candidate FAQ Chatbot</h3>
          <div className="h-64 overflow-y-auto border p-2 rounded mb-2 bg-gray-50 flex-1">
            {messages.map((msg, idx) => (
              <div key={idx} className={`my-1 p-2 rounded ${msg.type === 'user' ? 'bg-indigo-100 text-indigo-900 text-right' : 'bg-gray-200 text-gray-800 text-left'}`}>
                {msg.text}
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Ask a question..."
              className="flex-1 p-2 border rounded"
            />
            <button onClick={handleSend} className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Send</button>
          </div>
        </div>
      )}
    </div>
  );
}
