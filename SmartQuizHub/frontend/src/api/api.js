import api from './axios';

// Auth
export const login = (enterpriseId, password) =>
  api.post('/auth/login', { enterpriseId, password });

// Questions
export const getMyQuestions = (page = 0, size = 10) =>
  api.get(`/questions/my?page=${page}&size=${size}`);

export const getPendingReviews = (page = 0, size = 10) =>
  api.get(`/questions/pending-review?page=${page}&size=${size}`);

export const getQuestion = (id) => api.get(`/questions/${id}`);

export const createQuestion = (data) => api.post('/questions', data);

export const updateQuestion = (id, data) => api.put(`/questions/${id}`, data);

export const reviewQuestion = (id, action, comments) =>
  api.put(`/questions/${id}/review`, { action, comments });

export const bulkUpload = (file) => {
  const form = new FormData();
  form.append('file', file);
  return api.post('/questions/bulk-upload', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

// Master data
export const getStacks = () => api.get('/master/stacks');
export const getTopics = (stackId) => api.get(`/master/topics/${stackId}`);

// Admin
export const getQuestionBank = (page = 0, size = 10) =>
  api.get(`/admin/question-bank?page=${page}&size=${size}`);

export const getEligibleReviewers = (questionId) =>
  api.get(`/admin/questions/${questionId}/eligible-reviewers`);

export const assignReviewer = (questionId, reviewerEnterpriseId) =>
  api.put(`/admin/questions/${questionId}/assign-reviewer`, { reviewerEnterpriseId });
