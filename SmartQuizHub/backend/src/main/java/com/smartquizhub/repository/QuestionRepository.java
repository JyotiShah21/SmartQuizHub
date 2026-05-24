package com.smartquizhub.repository;

import com.smartquizhub.model.Question;
import com.smartquizhub.model.QuestionStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QuestionRepository extends JpaRepository<Question, Long> {

    Page<Question> findByCreatorEnterpriseId(String creatorEnterpriseId, Pageable pageable);

    Page<Question> findByReviewerEnterpriseIdAndStatus(String reviewerEnterpriseId, QuestionStatus status, Pageable pageable);

    Page<Question> findByStatusNot(QuestionStatus status, Pageable pageable);

    List<Question> findByStackIdAndStatus(Long stackId, QuestionStatus status);
}
