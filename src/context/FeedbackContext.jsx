import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialCourses, initialForms, initialSubmissions } from '../data/mockData';

const FeedbackContext = createContext();

export const useFeedback = () => useContext(FeedbackContext);

export const FeedbackProvider = ({ children }) => {
  const [courses, setCourses] = useState(() => {
    const saved = localStorage.getItem('courses');
    return saved ? JSON.parse(saved) : initialCourses;
  });

  const [forms, setForms] = useState(() => {
    const saved = localStorage.getItem('forms');
    return saved ? JSON.parse(saved) : initialForms;
  });

  const [submissions, setSubmissions] = useState(() => {
    const saved = localStorage.getItem('submissions');
    return saved ? JSON.parse(saved) : initialSubmissions;
  });

  useEffect(() => {
    localStorage.setItem('courses', JSON.stringify(courses));
    localStorage.setItem('forms', JSON.stringify(forms));
    localStorage.setItem('submissions', JSON.stringify(submissions));
  }, [courses, forms, submissions]);

  // Actions
  const addForm = (newForm) => {
    setForms([...forms, { ...newForm, id: `f${Date.now()}` }]);
  };

  const addSubmission = (newSubmission) => {
    setSubmissions([...submissions, { ...newSubmission, id: `s${Date.now()}` }]);
  };

  return (
    <FeedbackContext.Provider value={{ courses, forms, submissions, addForm, addSubmission }}>
      {children}
    </FeedbackContext.Provider>
  );
};
