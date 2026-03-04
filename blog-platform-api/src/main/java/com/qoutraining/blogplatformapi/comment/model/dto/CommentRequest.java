package com.qoutraining.blogplatformapi.comment.model.dto;

import jakarta.validation.constraints.NotBlank;

public record CommentRequest(
        @NotBlank(message = "Content is required")
        String content
) {
}
