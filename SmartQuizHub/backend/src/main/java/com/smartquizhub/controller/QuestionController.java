package com.smartquizhub.controller;

import com.smartquizhub.dto.QuestionRequest;
import com.smartquizhub.dto.ReviewRequest;
import com.smartquizhub.model.Question;
import com.smartquizhub.model.UserRole;
import com.smartquizhub.service.ExcelService;
import com.smartquizhub.service.QuestionService;
import com.smartquizhub.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/questions")
public class QuestionController {

    @Autowired
    private QuestionService questionService;

    @Autowired
    private ExcelService excelService;

    @Autowired
    private UserService userService;

    // Create a new question
    @PostMapping
    public ResponseEntity<Question> createQuestion(@RequestBody QuestionRequest req,
                                                   Authentication auth) {
        String enterpriseId = auth.getName();
        Question q = questionService.createQuestion(req, enterpriseId);
        return ResponseEntity.ok(q);
    }

    // Update an existing question
    @PutMapping("/{id}")
    public ResponseEntity<Question> updateQuestion(@PathVariable Long id,
                                                   @RequestBody QuestionRequest req,
                                                   Authentication auth) {
        String enterpriseId = auth.getName();
        boolean isAdmin = isAdmin(auth);
        Question q = questionService.updateQuestion(id, req, enterpriseId, isAdmin);
        return ResponseEntity.ok(q);
    }

    // Get my questions (created by me)
    @GetMapping("/my")
    public ResponseEntity<Page<Question>> getMyQuestions(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            Authentication auth) {
        String enterpriseId = auth.getName();
        PageRequest pageRequest = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return ResponseEntity.ok(questionService.getMyQuestions(enterpriseId, pageRequest));
    }

    // Get questions pending my review
    @GetMapping("/pending-review")
    public ResponseEntity<Page<Question>> getPendingReviews(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            Authentication auth) {
        String enterpriseId = auth.getName();
        PageRequest pageRequest = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return ResponseEntity.ok(questionService.getPendingReviews(enterpriseId, pageRequest));
    }

    // Review a question (approve/reject)
    @PutMapping("/{id}/review")
    public ResponseEntity<Question> reviewQuestion(@PathVariable Long id,
                                                   @RequestBody ReviewRequest req,
                                                   Authentication auth) {
        String enterpriseId = auth.getName();
        Question q = questionService.reviewQuestion(id, req, enterpriseId);
        return ResponseEntity.ok(q);
    }

    // Get single question by ID
    @GetMapping("/{id}")
    public ResponseEntity<Question> getQuestion(@PathVariable Long id) {
        return ResponseEntity.ok(questionService.getQuestionById(id));
    }

    // Bulk upload via Excel
    @PostMapping("/bulk-upload")
    public ResponseEntity<?> bulkUpload(@RequestParam("file") MultipartFile file,
                                        Authentication auth) {
        String enterpriseId = auth.getName();
        List<Question> uploaded = excelService.processBulkUpload(file, enterpriseId);
        return ResponseEntity.ok(uploaded.size() + " questions uploaded successfully");
    }

    private boolean isAdmin(Authentication auth) {
        return auth.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
    }
}
