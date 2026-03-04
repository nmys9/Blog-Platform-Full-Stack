package com.qoutraining.blogplatformapi.post.service.impl;

import com.qoutraining.blogplatformapi.auth.model.entity.User;
import com.qoutraining.blogplatformapi.auth.repository.UserRepository;
import com.qoutraining.blogplatformapi.category.model.entity.Category;
import com.qoutraining.blogplatformapi.category.repository.CategoryRepository;
import com.qoutraining.blogplatformapi.comment.model.entity.Comment;
import com.qoutraining.blogplatformapi.comment.repository.CommentRepository;
import com.qoutraining.blogplatformapi.common.exception.ResourceNotFoundException;
import com.qoutraining.blogplatformapi.common.exception.ForbiddenException;
import com.qoutraining.blogplatformapi.common.util.SecurityUtils;
import com.qoutraining.blogplatformapi.post.model.dto.PostRequest;
import com.qoutraining.blogplatformapi.post.model.dto.PostResponse;
import com.qoutraining.blogplatformapi.post.model.entity.Post;
import com.qoutraining.blogplatformapi.post.model.mapper.PostMapper;
import com.qoutraining.blogplatformapi.post.repository.PostRepository;
import com.qoutraining.blogplatformapi.post.service.PostService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class PostServiceImpl implements PostService {

    private final PostRepository postRepository;
    private final CategoryRepository categoryRepository;
    private final CommentRepository commentRepository;
    private final UserRepository userRepository;
    private final PostMapper postMapper;
    private final SecurityUtils securityUtils;

    @Override
    public List<PostResponse> getAllPosts() {
        return postRepository.findAll().stream()
                .map(postMapper::toResponse)
                .toList();
    }

    @Override
    public PostResponse getPostById(Long id) {
        Post post = postRepository.findById(id).orElseThrow(
                () -> new ResourceNotFoundException("Post with Id: " + id + " not found.")
        );
        return postMapper.toResponse(post);
    }

    @Override
    public List<PostResponse> getPostsByCategoryId(Long categoryId) {
        Category category = categoryRepository.findById(categoryId).orElseThrow(
                () -> new ResourceNotFoundException("Category with id: " + categoryId + " not found.")
        );
        return postRepository.findPostByCategory_Id(categoryId).stream()
                .map(postMapper::toResponse)
                .toList();
    }

    @Override
    public List<PostResponse> getPostsByUserId(Long userId) {
        User user = userRepository.findById(userId).orElseThrow(
                () -> new ResourceNotFoundException("User with id: " + userId + " not found.")
        );
        return postRepository.findPostByUser(user).stream()
                .map(postMapper::toResponse)
                .toList();

    }

    @Override
    @Transactional
    public PostResponse createPost(PostRequest request) {
        Post post = postMapper.toEntity(request);

        User user = securityUtils.getCurrentUser();
        Category category = categoryRepository.findById(request.categoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category with id: " + request.categoryId() + " not found "));

        post.setUser(user);
        post.setCategory(category);
        Post savedPost = postRepository.save(post);
        return postMapper.toResponse(savedPost);
    }

    @Override
    @Transactional
    public PostResponse updatePost(Long id, PostRequest request) {
        Post post = postRepository.findById(id).orElseThrow(
                () -> new ResourceNotFoundException("Post with Id: " + id + " not found."));

        User currentUser = securityUtils.getCurrentUser();

        if (!post.getUser().getId().equals(currentUser.getId())) {
            throw new ForbiddenException("You are not allowed to update this post");
        }

        postMapper.updateEntityFromDto(request, post);

        if (request.categoryId() != null) {
            Category category = categoryRepository.findById(request.categoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Category not found"));
            post.setCategory(category);
        }

        Post updatePost = postRepository.save(post);
        return postMapper.toResponse(updatePost);
    }

    @Override
    @Transactional
    public void deletePost(Long id) {
        Post post = postRepository.findById(id).orElseThrow(
                () -> new ResourceNotFoundException("Post with Id: " + id + " not found."));

        User currentUser = securityUtils.getCurrentUser();
        boolean isAdmin = currentUser.getRole().equals("ADMIN");

        if (!post.getUser().getId().equals(currentUser.getId()) && !isAdmin) {
            throw new ForbiddenException("You are not allowed to delete this post");
        }

        if (!post.getComments().isEmpty()) {
            List<Comment> comments = post.getComments();
            commentRepository.deleteAll(comments);
        }
        postRepository.delete(post);

    }
}
