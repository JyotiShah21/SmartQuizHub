package com.smartquizhub.service;

import com.smartquizhub.model.User;
import com.smartquizhub.model.UserRole;
import com.smartquizhub.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public Optional<User> authenticate(String enterpriseId, String rawPassword) {
        return userRepository.findByEnterpriseId(enterpriseId)
                .filter(u -> passwordEncoder.matches(rawPassword, u.getPassword()));
    }

    public List<User> getAllSmes() {
        return userRepository.findAll().stream()
                .filter(u -> u.getRole() == UserRole.SME || u.getRole() == UserRole.ADMIN)
                .toList();
    }

    public Optional<User> findByEnterpriseId(String enterpriseId) {
        return userRepository.findByEnterpriseId(enterpriseId);
    }
}
