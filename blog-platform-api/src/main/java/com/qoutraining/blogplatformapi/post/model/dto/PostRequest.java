package com.qoutraining.blogplatformapi.post.model.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record PostRequest(
        @NotBlank(message = "Title is required")
        @Size(min = 5, max = 500, message = "Title must be between 5 and 500 characters")
        String title,

        @NotBlank(message = "Content is required")
        @Size(min = 20, message = "Content should be at least 20 characters long")
        String content,

        @NotNull(message = "Category ID is required")
        Long categoryId
) {
}
