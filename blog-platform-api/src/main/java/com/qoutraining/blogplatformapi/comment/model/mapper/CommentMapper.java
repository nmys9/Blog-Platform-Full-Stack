package com.qoutraining.blogplatformapi.comment.model.mapper;

import com.qoutraining.blogplatformapi.auth.model.mapper.UserMapper;
import com.qoutraining.blogplatformapi.comment.model.dto.CommentRequest;
import com.qoutraining.blogplatformapi.comment.model.dto.CommentResponse;
import com.qoutraining.blogplatformapi.comment.model.entity.Comment;
import org.mapstruct.Mapper;
import org.mapstruct.NullValuePropertyMappingStrategy;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring",
        uses = {UserMapper.class},
        unmappedTargetPolicy = ReportingPolicy.IGNORE,
        nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE
)
public interface CommentMapper {

    CommentResponse toResponse(Comment entity);

    Comment toEntity(CommentRequest dto);
}
