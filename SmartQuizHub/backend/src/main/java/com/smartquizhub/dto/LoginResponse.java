package com.smartquizhub.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class LoginResponse {
    private String token;
    private String enterpriseId;
    private String name;
    private String role;
}
