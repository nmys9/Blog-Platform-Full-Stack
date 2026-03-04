package com.qoutraining.blogplatformapi.category.model.dto;

import jakarta.validation.constraints.NotBlank;

public record CategoryRequest(
        @NotBlank(message = "Category Name is required")
        String name
) {
}
