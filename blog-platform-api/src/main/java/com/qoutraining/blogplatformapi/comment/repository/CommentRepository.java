package com.qoutraining.blogplatformapi.comment.repository;

import com.qoutraining.blogplatformapi.comment.model.entity.Comment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CommentRepository extends JpaRepository<Comment,Long> {
    List<Comment> findCommentsByPost_Id(Long id);
}
