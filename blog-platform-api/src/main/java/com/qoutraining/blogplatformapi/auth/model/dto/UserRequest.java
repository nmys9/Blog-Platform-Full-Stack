package com.qoutraining.blogplatformapi.auth.model.dto;

public record UserRequest(
        String firstName,
        String lastName,
        String email,
        String bio
) {
}
