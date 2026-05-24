package com.smartquizhub.dto;

import lombok.Data;

@Data
public class LoginRequest {
    private String enterpriseId;
    private String password;
}
