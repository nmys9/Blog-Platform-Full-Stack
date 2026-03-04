package com.qoutraining.blogplatformapi.common.util;

import com.qoutraining.blogplatformapi.auth.model.entity.User;
import com.qoutraining.blogplatformapi.auth.repository.UserRepository;
import com.qoutraining.blogplatformapi.common.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class SecurityUtils {

    private final UserRepository userRepository;

    public User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found for the current session"));
    }
}