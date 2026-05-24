package com.smartquizhub.dto;

import lombok.Data;

@Data
public class QuestionRequest {
    private String questionStem;
    private String optionA;
    private String optionB;
    private String optionC;
    private String optionD;
    private String correctAnswer;
    private String difficulty;
    private Long stackId;
    private Long topicId;
    // sendForReview flag: if true, status = READY_FOR_REVIEW; else DRAFT
    private boolean sendForReview;
}
