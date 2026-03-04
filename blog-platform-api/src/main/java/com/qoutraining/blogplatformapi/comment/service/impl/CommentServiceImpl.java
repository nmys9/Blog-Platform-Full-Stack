package com.qoutraining.blogplatformapi.comment.service.impl;

import com.qoutraining.blogplatformapi.auth.model.entity.User;
import com.qoutraining.blogplatformapi.comment.model.dto.CommentRequest;
import com.qoutraining.blogplatformapi.comment.model.dto.CommentResponse;
import com.qoutraining.blogplatformapi.comment.model.entity.Comment;
import com.qoutraining.blogplatformapi.comment.model.mapper.CommentMapper;
import com.qoutraining.blogplatformapi.comment.repository.CommentRepository;
import com.qoutraining.blogplatformapi.comment.service.CommentService;
import com.qoutraining.blogplatformapi.common.exception.ResourceNotFoundException;
import com.qoutraining.blogplatformapi.common.exception.ForbiddenException;
import com.qoutraining.blogplatformapi.common.util.SecurityUtils;
import com.qoutraining.blogplatformapi.post.model.entity.Post;
import com.qoutraining.blogplatformapi.post.repository.PostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
@RequiredArgsConstructor
public class CommentServiceImpl implements CommentService {

    private final CommentRepository commentRepository;
    private final PostRepository postRepository;
    private final SecurityUtils securityUtils;
    private final CommentMapper commentMapper;

    @Override
    @Transactional
    public CommentResponse createComment(CommentRequest request, Long postId) {
        Comment comment = commentMapper.toEntity(request);

        User currentUser = securityUtils.getCurrentUser();

        Post post = postRepository.findById(postId).orElseThrow(
                () -> new ResourceNotFoundException("Post with Id: " + postId + " not found.")
        );

        comment.setUser(currentUser);
        comment.setPost(post);

        Comment savedComment = commentRepository.save(comment);

        return commentMapper.toResponse(savedComment);
    }

    @Override
    @Transactional
    public void deleteComment(Long commentId) {
        Comment comment = commentRepository.findById(commentId).orElseThrow(
                () -> new ResourceNotFoundException("Comment with id: " + commentId + " not found."));

        User currentUser = securityUtils.getCurrentUser();

        boolean isAdmin = currentUser.getRole().equals("ADMIN");

        if (!comment.getUser().getId().equals(currentUser.getId()) && !isAdmin) {
            throw new ForbiddenException("You are not allowed to delete this comment");
        }

        commentRepository.delete(comment);
    }
}
