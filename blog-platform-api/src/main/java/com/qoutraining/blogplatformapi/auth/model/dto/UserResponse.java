package com.qoutraining.blogplatformapi.auth.model.dto;

public record UserResponse(
        Long id,
        String email,
        String firstName,
        String lastName,
        String bio,
        byte[] image,
        String role
) {
}
