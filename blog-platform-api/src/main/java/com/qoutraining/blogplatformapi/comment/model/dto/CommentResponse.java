package com.qoutraining.blogplatformapi.comment.model.dto;

import com.qoutraining.blogplatformapi.auth.model.dto.SummaryUserResponse;

import java.time.Instant;

public record CommentResponse(
        Long id,
        String content,
        SummaryUserResponse user,
        Instant createdAt,
        Instant updatedAt
) {
}
