package com.smartquizhub.service;

import com.smartquizhub.dto.QuestionRequest;
import com.smartquizhub.dto.ReviewRequest;
import com.smartquizhub.model.Question;
import com.smartquizhub.model.QuestionStatus;
import com.smartquizhub.repository.QuestionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
public class QuestionService {

    @Autowired
    private QuestionRepository questionRepository;

    // Create a new question
    public Question createQuestion(QuestionRequest req, String creatorId) {
        Question q = new Question();
        mapRequestToQuestion(req, q);
        q.setCreatorEnterpriseId(creatorId);
        q.setStatus(req.isSendForReview() ? QuestionStatus.READY_FOR_REVIEW : QuestionStatus.DRAFT);
        return questionRepository.save(q);
    }

    // Update an existing question (DRAFT or REJECTED only for non-admins)
    public Question updateQuestion(Long id, QuestionRequest req, String enterpriseId, boolean isAdmin) {
        Question q = questionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Question not found: " + id));

        // Non-admins can only edit their own DRAFT or REJECTED questions
        if (!isAdmin) {
            if (!q.getCreatorEnterpriseId().equals(enterpriseId)) {
                throw new RuntimeException("Access denied");
            }
            if (q.getStatus() != QuestionStatus.DRAFT && q.getStatus() != QuestionStatus.REJECTED) {
                throw new RuntimeException("Question cannot be edited in status: " + q.getStatus());
            }
        }

        // Admins cannot edit DRAFT questions of other creators
        if (isAdmin && q.getStatus() == QuestionStatus.DRAFT && !q.getCreatorEnterpriseId().equals(enterpriseId)) {
            throw new RuntimeException("Admins cannot edit DRAFT questions of other creators");
        }

        mapRequestToQuestion(req, q);
        if (req.isSendForReview()) {
            q.setStatus(QuestionStatus.READY_FOR_REVIEW);
            q.setReviewerComments(null);
        }
        return questionRepository.save(q);
    }

    // Get questions created by a user (paginated)
    public Page<Question> getMyQuestions(String enterpriseId, Pageable pageable) {
        return questionRepository.findByCreatorEnterpriseId(enterpriseId, pageable);
    }

    // Get questions pending review for a user
    public Page<Question> getPendingReviews(String enterpriseId, Pageable pageable) {
        return questionRepository.findByReviewerEnterpriseIdAndStatus(
                enterpriseId, QuestionStatus.UNDER_REVIEW, pageable);
    }

    // Review a question (approve or reject)
    public Question reviewQuestion(Long id, ReviewRequest req, String reviewerEnterpriseId) {
        Question q = questionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Question not found: " + id));

        if (!q.getReviewerEnterpriseId().equals(reviewerEnterpriseId)) {
            throw new RuntimeException("You are not assigned as reviewer for this question");
        }
        if (q.getStatus() != QuestionStatus.UNDER_REVIEW) {
            throw new RuntimeException("Question is not under review");
        }

        if ("APPROVE".equalsIgnoreCase(req.getAction())) {
            q.setStatus(QuestionStatus.APPROVED);
            q.setReviewerComments(req.getComments());
        } else if ("REJECT".equalsIgnoreCase(req.getAction())) {
            if (req.getComments() == null || req.getComments().isBlank()) {
                throw new RuntimeException("Comments are mandatory for rejection");
            }
            q.setStatus(QuestionStatus.REJECTED);
            q.setReviewerComments(req.getComments());
        } else {
            throw new RuntimeException("Invalid action: " + req.getAction());
        }

        return questionRepository.save(q);
    }

    // Get a single question by ID
    public Question getQuestionById(Long id) {
        return questionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Question not found: " + id));
    }

    // Assign reviewer (Admin only)
    public Question assignReviewer(Long id, String reviewerEnterpriseId) {
        Question q = questionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Question not found: " + id));

        if (q.getStatus() != QuestionStatus.READY_FOR_REVIEW) {
            throw new RuntimeException("Can only assign reviewer to READY_FOR_REVIEW questions");
        }

        q.setReviewerEnterpriseId(reviewerEnterpriseId);
        q.setStatus(QuestionStatus.UNDER_REVIEW);
        return questionRepository.save(q);
    }

    // Admin: get all questions excluding DRAFT of others
    public Page<Question> getAllQuestionsForAdmin(Pageable pageable) {
        return questionRepository.findAll(pageable);
    }

    private void mapRequestToQuestion(QuestionRequest req, Question q) {
        q.setQuestionStem(req.getQuestionStem());
        q.setOptionA(req.getOptionA());
        q.setOptionB(req.getOptionB());
        q.setOptionC(req.getOptionC());
        q.setOptionD(req.getOptionD());
        q.setCorrectAnswer(req.getCorrectAnswer());
        q.setDifficulty(req.getDifficulty());
        q.setStackId(req.getStackId());
        q.setTopicId(req.getTopicId());
    }
}
