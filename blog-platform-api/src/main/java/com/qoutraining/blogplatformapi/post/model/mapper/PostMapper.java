package com.qoutraining.blogplatformapi.post.model.mapper;

import com.qoutraining.blogplatformapi.auth.model.mapper.UserMapper;
import com.qoutraining.blogplatformapi.category.model.mapper.CategoryMapper;
import com.qoutraining.blogplatformapi.comment.model.mapper.CommentMapper;
import com.qoutraining.blogplatformapi.post.model.dto.PostRequest;
import com.qoutraining.blogplatformapi.post.model.dto.PostResponse;
import com.qoutraining.blogplatformapi.post.model.entity.Post;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring",
        uses = {UserMapper.class, CategoryMapper.class, CommentMapper.class},
        unmappedTargetPolicy = ReportingPolicy.IGNORE,
        nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
public interface PostMapper {

    PostResponse toResponse(Post entity);

    Post toEntity(PostRequest dto);

    void updateEntityFromDto(PostRequest dto, @MappingTarget Post entity);
}
