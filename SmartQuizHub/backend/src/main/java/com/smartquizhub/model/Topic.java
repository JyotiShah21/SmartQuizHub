package com.smartquizhub.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "topics")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Topic {

    @Id
    @Column(name = "topic_id")
    private Long topicId;

    @Column(name = "stack_id")
    private Long stackId;

    @Column(name = "topic_name", nullable = false)
    private String topicName;
}
