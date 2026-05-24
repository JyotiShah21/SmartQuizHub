package com.smartquizhub.controller;

import com.smartquizhub.dto.AssignReviewerRequest;
import com.smartquizhub.model.Question;
import com.smartquizhub.model.User;
import com.smartquizhub.model.UserStackMapping;
import com.smartquizhub.repository.UserStackMappingRepository;
import com.smartquizhub.service.QuestionService;
import com.smartquizhub.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    @Autowired
    private QuestionService questionService;

    @Autowired
    private UserService userService;

    @Autowired
    private UserStackMappingRepository userStackMappingRepository;

    // Get full question bank (all questions)
    @GetMapping("/question-bank")
    public ResponseEntity<Page<Question>> getQuestionBank(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        PageRequest pageRequest = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return ResponseEntity.ok(questionService.getAllQuestionsForAdmin(pageRequest));
    }

    // Assign a reviewer to a question
    @PutMapping("/questions/{id}/assign-reviewer")
    public ResponseEntity<Question> assignReviewer(@PathVariable Long id,
                                                   @RequestBody AssignReviewerRequest req,
                                                   Authentication auth) {
        // Prevent self-review
        Question q = questionService.getQuestionById(id);
        if (req.getReviewerEnterpriseId().equals(q.getCreatorEnterpriseId())) {
            return ResponseEntity.badRequest().build();
        }
        return ResponseEntity.ok(questionService.assignReviewer(id, req.getReviewerEnterpriseId()));
    }

    // Get eligible reviewers for a question (same stack, not creator)
    @GetMapping("/questions/{id}/eligible-reviewers")
    public ResponseEntity<?> getEligibleReviewers(@PathVariable Long id) {
        Question q = questionService.getQuestionById(id);
        List<UserStackMapping> stackMappings = userStackMappingRepository.findByStackId(q.getStackId());

        List<Map<String, String>> reviewers = stackMappings.stream()
                .map(m -> m.getEnterpriseId())
                .distinct()
                .filter(eid -> !eid.equals(q.getCreatorEnterpriseId()))
                .map(eid -> {
                    String name = userService.findByEnterpriseId(eid)
                            .map(User::getName).orElse(eid);
                    return Map.of("enterpriseId", eid, "name", name);
                })
                .toList();

        return ResponseEntity.ok(reviewers);
    }

    // Get all users (for admin reference)
    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllSmes());
    }
}
