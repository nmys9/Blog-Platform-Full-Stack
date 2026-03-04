package com.qoutraining.blogplatformapi.auth.model.dto;

public record AuthResponse(
        String token,
        UserResponse user
) {
}
