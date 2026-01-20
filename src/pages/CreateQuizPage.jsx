import React, { useState } from 'react';
import '../styles/CreateQuizPage.css';

function CreateQuizPage({ onCreateQuiz, onCancel }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [questions, setQuestions] = useState([
    { question: '', options: ['', '', '', ''], correctAnswer: 0 }
  ]);
  const [errors, setErrors] = useState({});

  const handleQuestionChange = (index, value) => {
    const newQuestions = [...questions];
    newQuestions[index].question = value;
    setQuestions(newQuestions);
  };

  const handleOptionChange = (questionIndex, optionIndex, value) => {
    const newQuestions = [...questions];
    newQuestions[questionIndex].options[optionIndex] = value;
    setQuestions(newQuestions);
  };

  const handleCorrectAnswerChange = (questionIndex, optionIndex) => {
    const newQuestions = [...questions];
    newQuestions[questionIndex].correctAnswer = optionIndex;
    setQuestions(newQuestions);
  };

  const addQuestion = () => {
    if (questions.length < 10) {
      setQuestions([...questions, { question: '', options: ['', '', '', ''], correctAnswer: 0 }]);
    } else {
      alert('Maximum 10 questions allowed per quiz');
    }
  };

  const removeQuestion = (index) => {
    if (questions.length > 1) {
      setQuestions(questions.filter((_, i) => i !== index));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!title.trim()) newErrors.title = 'Quiz title is required';
    if (!description.trim()) newErrors.description = 'Quiz description is required';

    questions.forEach((q, index) => {
      if (!q.question.trim()) newErrors[`question-${index}`] = 'Question text is required';
      if (q.options.some(opt => !opt.trim())) {
        newErrors[`options-${index}`] = 'All options must be filled';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onCreateQuiz({ title, description, questions });
    }
  };

  return (
    <div className="create-quiz-page">
      <div className="create-quiz-container">
        <h2>Create a New Quiz</h2>

        <form onSubmit={handleSubmit} className="quiz-form">
          <div className="form-group">
            <label htmlFor="title">Quiz Title</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter quiz title"
              className={errors.title ? 'input-error' : ''}
            />
            {errors.title && <span className="error-message">{errors.title}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="description">Quiz Description</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what this quiz is about"
              rows="3"
              className={errors.description ? 'input-error' : ''}
            />
            {errors.description && <span className="error-message">{errors.description}</span>}
          </div>

          <div className="questions-section">
            <h3>Questions</h3>
            {questions.map((q, qIndex) => (
              <div key={qIndex} className="question-card">
                <div className="question-header">
                  <h4>Question {qIndex + 1}</h4>
                  {questions.length > 1 && (
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => removeQuestion(qIndex)}
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor={`question-${qIndex}`}>Question Text</label>
                  <input
                    id={`question-${qIndex}`}
                    type="text"
                    value={q.question}
                    onChange={(e) => handleQuestionChange(qIndex, e.target.value)}
                    placeholder="Enter question text"
                    className={errors[`question-${qIndex}`] ? 'input-error' : ''}
                  />
                  {errors[`question-${qIndex}`] && (
                    <span className="error-message">{errors[`question-${qIndex}`]}</span>
                  )}
                </div>

                <div className="options-section">
                  <label>Answer Options (Select the correct one)</label>
                  {q.options.map((option, oIndex) => (
                    <div key={oIndex} className="option-group">
                      <input
                        type="radio"
                        name={`correct-${qIndex}`}
                        checked={q.correctAnswer === oIndex}
                        onChange={() => handleCorrectAnswerChange(qIndex, oIndex)}
                      />
                      <input
                        type="text"
                        value={option}
                        onChange={(e) => handleOptionChange(qIndex, oIndex, e.target.value)}
                        placeholder={`Option ${oIndex + 1}`}
                        className={errors[`options-${qIndex}`] ? 'input-error' : ''}
                      />
                    </div>
                  ))}
                  {errors[`options-${qIndex}`] && (
                    <span className="error-message">{errors[`options-${qIndex}`]}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <button type="button" className="btn btn-secondary" onClick={addQuestion} disabled={questions.length >= 10}>
            + Add Another Question {questions.length >= 10 && '(Max 10)'}
          </button>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              Create Quiz
            </button>
            <button type="button" className="btn btn-outline" onClick={onCancel}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateQuizPage;
