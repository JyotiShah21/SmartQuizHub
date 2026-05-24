package com.smartquizhub.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "user_stack_mappings")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserStackMapping {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "enterprise_id")
    private String enterpriseId;

    @Column(name = "stack_id")
    private Long stackId;
}
