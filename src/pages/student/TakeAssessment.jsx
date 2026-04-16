import React, { useState, useEffect, useRef } from 'react';
import api from '../../services/api';
import { useParams, useNavigate } from 'react-router-dom';
import 'katex/dist/katex.min.css';
import { InlineMath } from 'react-katex';

const TakeAssessment = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [assessmentMeta, setAssessmentMeta] = useState(null);
  
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(null);
  const [started, setStarted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Focus tracking for basic anti-cheat
  const [warnings, setWarnings] = useState(0);

  useEffect(() => {
    const fetchInit = async () => {
      try {
        const [qRes, aRes] = await Promise.all([
          api.get(`/assessments/${id}/questions`),
          api.get('/assessments')
        ]);
        setQuestions(qRes.data);
        const meta = aRes.data.find(a => a._id === id);
        if(meta) {
          setAssessmentMeta(meta);
          setTimeLeft(meta.duration * 60);
        }
      } catch(err) { console.error(err); }
    };
    fetchInit();
  }, [id]);

  // Anti-cheat & Timer effect
  useEffect(() => {
    if(!started || submitting) return;
    
    // Timer
    const timerId = setInterval(() => {
      setTimeLeft(prev => {
        if(prev <= 1) {
          clearInterval(timerId);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Visibility mapping (Tab Switching)
    const handleVisibilityChange = () => {
      if(document.hidden) {
        setWarnings(w => w + 1);
        alert('Warning: Tab switching is strictly prohibited during the assessment!');
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      clearInterval(timerId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  // eslint-disable-next-line
  }, [started, submitting]);

  const handleStart = async () => {
    try {
      if(document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
      setStarted(true);
    } catch(err) {
      console.error(err);
      alert('Could not enter fullscreen, but starting anyway.');
      setStarted(true);
    }
  };

  const handleSelect = (qId, option) => {
    setAnswers(prev => ({ ...prev, [qId]: option }));
  };

  const handleSubmit = async () => {
    if(submitting) return;
    setSubmitting(true);
    
    // Formatting answers for API
    const formattedAnswers = Object.keys(answers).map(qId => ({
      questionId: qId,
      selectedOption: answers[qId]
    }));

    try {
      await api.post('/results', { assessmentId: id, answers: formattedAnswers });
      if(document.exitFullscreen) document.exitFullscreen();
      navigate('/dashboard/my-results');
    } catch(err) {
      console.error(err);
      alert('Error submitting test. Please contact admin.');
      setSubmitting(false);
    }
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const renderMath = (text) => {
    if(!text) return '';
    if(text.includes('$')) {
      const parts = text.split('$');
      return parts.map((p, i) => i%2 !== 0 ? <InlineMath key={i} math={p} /> : p);
    }
    return text;
  };

  if(!started) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[500px] bg-white rounded-xl shadow p-8 text-center max-w-2xl mx-auto border border-blue-100">
        <h2 className="text-3xl font-extrabold mb-4">{assessmentMeta?.title || 'Loading...'}</h2>
        <p className="text-gray-600 mb-8">{assessmentMeta?.description}</p>
        <div className="bg-yellow-50 text-yellow-800 p-6 rounded-lg mb-8 space-y-2 text-left w-full">
          <strong>⚠️ Test Instructions:</strong>
          <ul className="list-disc pl-5">
            <li>You have **{assessmentMeta?.duration} minutes** to complete this test.</li>
            <li>The test will automatically enter Fullscreen mode.</li>
            <li>Tab switching or exiting fullscreen is monitored and recorded.</li>
            <li>Unanswered questions will not be penalized (No negative marking setup).</li>
          </ul>
        </div>
        <button onClick={handleStart} className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold text-xl hover:bg-blue-700 shadow-lg hover:scale-105 transition">
          I'm Ready. Start Assessment
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto pb-20">
      {/* Sticky Header */}
      <div className="sticky top-0 bg-white border-b shadow-sm p-4 mb-8 flex justify-between items-center z-50 rounded-b-xl">
        <div className="font-bold text-lg text-gray-800">{assessmentMeta?.title}</div>
        <div className="flex items-center gap-6">
           <div className="text-red-500 font-bold text-sm">Warnings: {warnings}</div>
           <div className={`font-mono text-xl font-bold px-4 py-2 rounded ${timeLeft < 60 ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-gray-100'}`}>
             {formatTime(timeLeft)}
           </div>
           <button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded font-bold shadow transition">
             Submit Test
           </button>
        </div>
      </div>

      {/* MCQs */}
      <div className="space-y-8">
        {questions.map((q, i) => (
          <div key={q._id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h4 className="text-lg font-bold mb-4 text-gray-800">
              <span className="text-blue-600 mr-2">Q{i+1}.</span> 
              {renderMath(q.questionText)}
            </h4>
            <div className="space-y-3 pl-6">
              {['A', 'B', 'C', 'D'].map(opt => (
                <label key={opt} className={`flex items-center p-3 rounded-lg border cursor-pointer transition ${answers[q._id] === opt ? 'bg-blue-50 border-blue-500 ring-1 ring-blue-500' : 'hover:bg-gray-50 border-gray-200'}`}>
                  <input 
                    type="radio" 
                    name={q._id} 
                    value={opt}
                    checked={answers[q._id] === opt} 
                    onChange={() => handleSelect(q._id, opt)}
                    className="w-4 h-4 text-blue-600 focus:ring-blue-500 mr-4"
                  />
                  <span className="text-gray-700">{renderMath(q.options[opt])}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TakeAssessment;
