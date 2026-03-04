package com.qoutraining.blogplatformapi.post.model.dto;

import com.qoutraining.blogplatformapi.auth.model.dto.SummaryUserResponse;
import com.qoutraining.blogplatformapi.category.model.dto.CategoryResponse;
import com.qoutraining.blogplatformapi.comment.model.dto.CommentResponse;
import com.qoutraining.blogplatformapi.comment.model.entity.Comment;

import java.time.Instant;
import java.util.List;

public record PostResponse(
        Long id,
        String title,
        String content,
        SummaryUserResponse user,
        CategoryResponse category,
        List<CommentResponse> comments,
        Instant createdAt,
        Instant updatedAt
) {
}
