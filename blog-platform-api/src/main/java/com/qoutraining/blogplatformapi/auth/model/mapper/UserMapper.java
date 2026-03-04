package com.qoutraining.blogplatformapi.auth.model.mapper;

import com.qoutraining.blogplatformapi.auth.model.dto.SummaryUserResponse;
import com.qoutraining.blogplatformapi.auth.model.dto.UserRequest;
import com.qoutraining.blogplatformapi.auth.model.dto.UserResponse;
import com.qoutraining.blogplatformapi.auth.model.entity.User;
import com.qoutraining.blogplatformapi.post.model.dto.PostResponse;
import com.qoutraining.blogplatformapi.post.model.entity.Post;
import com.qoutraining.blogplatformapi.post.model.mapper.PostMapper;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring",
        unmappedTargetPolicy = ReportingPolicy.IGNORE,
        nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE
)
public interface UserMapper {

    User toEntity(UserRequest dto);

    UserResponse toUserResponse(User entity);

    SummaryUserResponse toSummaryUserResponse(User entity);

    PostResponse toResponse(Post entity);

    void updateEntityFromDto(UserRequest dto, @MappingTarget User entity);
}
