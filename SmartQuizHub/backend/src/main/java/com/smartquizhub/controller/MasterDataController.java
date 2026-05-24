package com.smartquizhub.controller;

import com.smartquizhub.model.TechnologyStack;
import com.smartquizhub.model.Topic;
import com.smartquizhub.repository.TechnologyStackRepository;
import com.smartquizhub.repository.TopicRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/master")
public class MasterDataController {

    @Autowired
    private TechnologyStackRepository stackRepository;

    @Autowired
    private TopicRepository topicRepository;

    @GetMapping("/stacks")
    public ResponseEntity<List<TechnologyStack>> getAllStacks() {
        return ResponseEntity.ok(stackRepository.findAll());
    }

    @GetMapping("/topics/{stackId}")
    public ResponseEntity<List<Topic>> getTopicsByStack(@PathVariable Long stackId) {
        return ResponseEntity.ok(topicRepository.findByStackId(stackId));
    }
}
