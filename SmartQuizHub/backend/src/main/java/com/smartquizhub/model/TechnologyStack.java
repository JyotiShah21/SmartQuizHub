package com.smartquizhub.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "technology_stacks")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class TechnologyStack {

    @Id
    @Column(name = "stack_id")
    private Long stackId;

    @Column(name = "stack_name", nullable = false)
    private String stackName;
}
