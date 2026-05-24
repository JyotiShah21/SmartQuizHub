package com.smartquizhub.service;

import com.smartquizhub.model.Question;
import com.smartquizhub.model.QuestionStatus;
import com.smartquizhub.repository.QuestionRepository;
import com.smartquizhub.repository.TechnologyStackRepository;
import com.smartquizhub.repository.TopicRepository;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.InputStream;
import java.util.ArrayList;
import java.util.List;

@Service
public class ExcelService {

    @Autowired
    private QuestionRepository questionRepository;

    @Autowired
    private TechnologyStackRepository stackRepository;

    @Autowired
    private TopicRepository topicRepository;

    public List<Question> processBulkUpload(MultipartFile file, String creatorEnterpriseId) {
        List<Question> saved = new ArrayList<>();

        try (InputStream is = file.getInputStream();
             Workbook workbook = new XSSFWorkbook(is)) {

            Sheet sheet = workbook.getSheetAt(0);
            // Row 0 = header, data starts from Row 1
            for (int i = 1; i <= sheet.getLastRowNum(); i++) {
                Row row = sheet.getRow(i);
                if (row == null) continue;

                String stem = getCellValue(row, 0);
                String optA = getCellValue(row, 1);
                String optB = getCellValue(row, 2);
                String optC = getCellValue(row, 3);
                String optD = getCellValue(row, 4);
                String correctAnswer = getCellValue(row, 5);
                String difficulty = getCellValue(row, 6);
                String stackIdStr = getCellValue(row, 7);
                String topicIdStr = getCellValue(row, 8);

                // Validate required fields
                if (stem.isBlank() || optA.isBlank() || optB.isBlank() || optC.isBlank()
                        || optD.isBlank() || correctAnswer.isBlank() || difficulty.isBlank()
                        || stackIdStr.isBlank() || topicIdStr.isBlank()) {
                    continue; // skip invalid rows
                }

                Question q = new Question();
                q.setQuestionStem(stem);
                q.setOptionA(optA);
                q.setOptionB(optB);
                q.setOptionC(optC);
                q.setOptionD(optD);
                q.setCorrectAnswer(correctAnswer.trim().toUpperCase());
                q.setDifficulty(difficulty);
                q.setStackId(Long.parseLong(stackIdStr.trim()));
                q.setTopicId(Long.parseLong(topicIdStr.trim()));
                q.setCreatorEnterpriseId(creatorEnterpriseId);
                q.setStatus(QuestionStatus.DRAFT);

                saved.add(questionRepository.save(q));
            }

        } catch (Exception e) {
            throw new RuntimeException("Failed to process Excel file: " + e.getMessage(), e);
        }

        return saved;
    }

    private String getCellValue(Row row, int colIndex) {
        Cell cell = row.getCell(colIndex);
        if (cell == null) return "";
        return switch (cell.getCellType()) {
            case STRING -> cell.getStringCellValue().trim();
            case NUMERIC -> String.valueOf((long) cell.getNumericCellValue());
            case BOOLEAN -> String.valueOf(cell.getBooleanCellValue());
            default -> "";
        };
    }
}
