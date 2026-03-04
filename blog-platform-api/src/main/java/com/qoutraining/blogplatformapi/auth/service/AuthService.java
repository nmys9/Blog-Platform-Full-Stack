package com.qoutraining.blogplatformapi.auth.service;

import com.qoutraining.blogplatformapi.auth.model.dto.AuthResponse;
import com.qoutraining.blogplatformapi.auth.model.dto.LoginRequest;
import com.qoutraining.blogplatformapi.auth.model.dto.RegisterRequest;

public interface AuthService {
    AuthResponse login(LoginRequest request);
    AuthResponse register(RegisterRequest request);
}
