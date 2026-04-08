export const initialCourses = [
  { id: 'c1', name: 'Introduction to Computer Science', instructor: 'Dr. Alan Turing' },
  { id: 'c2', name: 'Advanced Web Development', instructor: 'Prof. Tim Berners-Lee' },
  { id: 'c3', name: 'Data Structures & Algorithms', instructor: 'Dr. Ada Lovelace' },
];

export const initialForms = [
  {
    id: 'f1',
    courseId: 'c1',
    title: 'Mid-term Course Evaluation',
    questions: [
      { id: 'q1', text: 'How would you rate the overall course content? (1-5)', type: 'scale' },
      { id: 'q2', text: 'Is the pacing of the course appropriate?', type: 'boolean' },
      { id: 'q3', text: 'What can be improved in the upcoming weeks?', type: 'text' },
    ]
  }
];

export const initialSubmissions = [
  {
    id: 's1',
    formId: 'f1',
    studentId: 'stu_101',
    answers: {
      'q1': 4,
      'q2': 'Yes',
      'q3': 'Adding more interactive coding sessions would be great.'
    }
  },
  {
    id: 's2',
    formId: 'f1',
    studentId: 'stu_102',
    answers: {
      'q1': 5,
      'q2': 'Yes',
      'q3': 'Very clear explanations, nothing to change.'
    }
  },
  {
    id: 's3',
    formId: 'f1',
    studentId: 'stu_103',
    answers: {
      'q1': 3,
      'q2': 'No',
      'q3': 'Sometimes it goes too fast.'
    }
  }
];
