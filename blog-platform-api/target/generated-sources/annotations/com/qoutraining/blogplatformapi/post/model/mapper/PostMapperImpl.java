package com.qoutraining.blogplatformapi.post.model.mapper;

import com.qoutraining.blogplatformapi.auth.model.dto.SummaryUserResponse;
import com.qoutraining.blogplatformapi.auth.model.mapper.UserMapper;
import com.qoutraining.blogplatformapi.category.model.dto.CategoryResponse;
import com.qoutraining.blogplatformapi.category.model.mapper.CategoryMapper;
import com.qoutraining.blogplatformapi.comment.model.dto.CommentResponse;
import com.qoutraining.blogplatformapi.comment.model.entity.Comment;
import com.qoutraining.blogplatformapi.comment.model.mapper.CommentMapper;
import com.qoutraining.blogplatformapi.post.model.dto.PostRequest;
import com.qoutraining.blogplatformapi.post.model.dto.PostResponse;
import com.qoutraining.blogplatformapi.post.model.entity.Post;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import javax.annotation.processing.Generated;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-03-03T14:23:10+0300",
    comments = "version: 1.6.3, compiler: javac, environment: Java 22.0.2 (Oracle Corporation)"
)
@Component
public class PostMapperImpl implements PostMapper {

    @Autowired
    private UserMapper userMapper;
    @Autowired
    private CategoryMapper categoryMapper;
    @Autowired
    private CommentMapper commentMapper;

    @Override
    public PostResponse toResponse(Post entity) {
        if ( entity == null ) {
            return null;
        }

        Long id = null;
        String title = null;
        String content = null;
        SummaryUserResponse user = null;
        CategoryResponse category = null;
        List<CommentResponse> comments = null;
        Instant createdAt = null;
        Instant updatedAt = null;

        id = entity.getId();
        title = entity.getTitle();
        content = entity.getContent();
        user = userMapper.toSummaryUserResponse( entity.getUser() );
        category = categoryMapper.toResponse( entity.getCategory() );
        comments = commentListToCommentResponseList( entity.getComments() );
        createdAt = entity.getCreatedAt();
        updatedAt = entity.getUpdatedAt();

        PostResponse postResponse = new PostResponse( id, title, content, user, category, comments, createdAt, updatedAt );

        return postResponse;
    }

    @Override
    public Post toEntity(PostRequest dto) {
        if ( dto == null ) {
            return null;
        }

        Post.PostBuilder<?, ?> post = Post.builder();

        post.title( dto.title() );
        post.content( dto.content() );

        return post.build();
    }

    @Override
    public void updateEntityFromDto(PostRequest dto, Post entity) {
        if ( dto == null ) {
            return;
        }

        if ( dto.title() != null ) {
            entity.setTitle( dto.title() );
        }
        if ( dto.content() != null ) {
            entity.setContent( dto.content() );
        }
    }

    protected List<CommentResponse> commentListToCommentResponseList(List<Comment> list) {
        if ( list == null ) {
            return null;
        }

        List<CommentResponse> list1 = new ArrayList<CommentResponse>( list.size() );
        for ( Comment comment : list ) {
            list1.add( commentMapper.toResponse( comment ) );
        }

        return list1;
    }
}
