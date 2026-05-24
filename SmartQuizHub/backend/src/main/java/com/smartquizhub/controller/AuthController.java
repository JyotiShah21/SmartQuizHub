package com.smartquizhub.controller;

import com.smartquizhub.config.JwtUtil;
import com.smartquizhub.dto.LoginRequest;
import com.smartquizhub.dto.LoginResponse;
import com.smartquizhub.model.User;
import com.smartquizhub.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserService userService;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest req) {
        Optional<User> userOpt = userService.authenticate(req.getEnterpriseId(), req.getPassword());
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Invalid credentials");
        }
        User user = userOpt.get();
        String token = jwtUtil.generateToken(user.getEnterpriseId(), user.getRole().name());
        return ResponseEntity.ok(new LoginResponse(
                token,
                user.getEnterpriseId(),
                user.getName(),
                user.getRole().name()
        ));
    }
}
