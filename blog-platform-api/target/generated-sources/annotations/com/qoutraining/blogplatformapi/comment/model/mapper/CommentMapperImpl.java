package com.qoutraining.blogplatformapi.comment.model.mapper;

import com.qoutraining.blogplatformapi.auth.model.dto.SummaryUserResponse;
import com.qoutraining.blogplatformapi.auth.model.mapper.UserMapper;
import com.qoutraining.blogplatformapi.comment.model.dto.CommentRequest;
import com.qoutraining.blogplatformapi.comment.model.dto.CommentResponse;
import com.qoutraining.blogplatformapi.comment.model.entity.Comment;
import java.time.Instant;
import javax.annotation.processing.Generated;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-03-03T14:23:10+0300",
    comments = "version: 1.6.3, compiler: javac, environment: Java 22.0.2 (Oracle Corporation)"
)
@Component
public class CommentMapperImpl implements CommentMapper {

    @Autowired
    private UserMapper userMapper;

    @Override
    public CommentResponse toResponse(Comment entity) {
        if ( entity == null ) {
            return null;
        }

        Long id = null;
        String content = null;
        SummaryUserResponse user = null;
        Instant createdAt = null;
        Instant updatedAt = null;

        id = entity.getId();
        content = entity.getContent();
        user = userMapper.toSummaryUserResponse( entity.getUser() );
        createdAt = entity.getCreatedAt();
        updatedAt = entity.getUpdatedAt();

        CommentResponse commentResponse = new CommentResponse( id, content, user, createdAt, updatedAt );

        return commentResponse;
    }

    @Override
    public Comment toEntity(CommentRequest dto) {
        if ( dto == null ) {
            return null;
        }

        Comment.CommentBuilder<?, ?> comment = Comment.builder();

        comment.content( dto.content() );

        return comment.build();
    }
}
