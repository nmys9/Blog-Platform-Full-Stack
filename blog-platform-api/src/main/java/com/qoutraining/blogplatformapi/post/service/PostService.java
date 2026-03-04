package com.qoutraining.blogplatformapi.post.service;

import com.qoutraining.blogplatformapi.post.model.dto.PostRequest;
import com.qoutraining.blogplatformapi.post.model.dto.PostResponse;

import java.util.List;

public interface PostService {
    List<PostResponse> getAllPosts();
    PostResponse getPostById(Long id);
    List<PostResponse> getPostsByCategoryId(Long categoryId);
    List<PostResponse> getPostsByUserId(Long userId);
    PostResponse createPost(PostRequest request);
    PostResponse updatePost(Long id, PostRequest request);
    void deletePost(Long id);
}
