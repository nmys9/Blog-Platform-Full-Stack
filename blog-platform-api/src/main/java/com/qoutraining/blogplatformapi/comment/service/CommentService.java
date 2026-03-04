package com.qoutraining.blogplatformapi.comment.service;

import com.qoutraining.blogplatformapi.comment.model.dto.CommentRequest;
import com.qoutraining.blogplatformapi.comment.model.dto.CommentResponse;

public interface CommentService {
    CommentResponse createComment(CommentRequest request, Long postId);
    void deleteComment(Long commentId);
}
