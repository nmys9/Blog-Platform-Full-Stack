package com.qoutraining.blogplatformapi.auth.model.dto;

public record SummaryUserResponse(
        Long id,
        String firstName,
        String lastName,
        String bio,
        byte[] image
) {
}
