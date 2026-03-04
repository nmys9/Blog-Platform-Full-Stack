package com.qoutraining.blogplatformapi.post.repository;

import com.qoutraining.blogplatformapi.auth.model.entity.User;
import com.qoutraining.blogplatformapi.post.model.entity.Post;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PostRepository extends JpaRepository<Post, Long> {
    List<Post> findPostByCategory_Id(Long id);
    List<Post> findPostByUser(User user);
}
