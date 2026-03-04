package com.qoutraining.blogplatformapi.auth.model.mapper;

import com.qoutraining.blogplatformapi.auth.model.dto.SummaryUserResponse;
import com.qoutraining.blogplatformapi.auth.model.dto.UserRequest;
import com.qoutraining.blogplatformapi.auth.model.dto.UserResponse;
import com.qoutraining.blogplatformapi.auth.model.entity.User;
import com.qoutraining.blogplatformapi.category.model.dto.CategoryResponse;
import com.qoutraining.blogplatformapi.category.model.entity.Category;
import com.qoutraining.blogplatformapi.comment.model.dto.CommentResponse;
import com.qoutraining.blogplatformapi.comment.model.entity.Comment;
import com.qoutraining.blogplatformapi.post.model.dto.PostResponse;
import com.qoutraining.blogplatformapi.post.model.entity.Post;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-03-03T14:23:10+0300",
    comments = "version: 1.6.3, compiler: javac, environment: Java 22.0.2 (Oracle Corporation)"
)
@Component
public class UserMapperImpl implements UserMapper {

    @Override
    public User toEntity(UserRequest dto) {
        if ( dto == null ) {
            return null;
        }

        User.UserBuilder<?, ?> user = User.builder();

        user.email( dto.email() );
        user.firstName( dto.firstName() );
        user.lastName( dto.lastName() );
        user.bio( dto.bio() );

        return user.build();
    }

    @Override
    public UserResponse toUserResponse(User entity) {
        if ( entity == null ) {
            return null;
        }

        Long id = null;
        String email = null;
        String firstName = null;
        String lastName = null;
        String bio = null;
        byte[] image = null;
        String role = null;

        id = entity.getId();
        email = entity.getEmail();
        firstName = entity.getFirstName();
        lastName = entity.getLastName();
        bio = entity.getBio();
        byte[] image1 = entity.getImage();
        if ( image1 != null ) {
            image = Arrays.copyOf( image1, image1.length );
        }
        role = entity.getRole();

        UserResponse userResponse = new UserResponse( id, email, firstName, lastName, bio, image, role );

        return userResponse;
    }

    @Override
    public SummaryUserResponse toSummaryUserResponse(User entity) {
        if ( entity == null ) {
            return null;
        }

        Long id = null;
        String firstName = null;
        String lastName = null;
        String bio = null;
        byte[] image = null;

        id = entity.getId();
        firstName = entity.getFirstName();
        lastName = entity.getLastName();
        bio = entity.getBio();
        byte[] image1 = entity.getImage();
        if ( image1 != null ) {
            image = Arrays.copyOf( image1, image1.length );
        }

        SummaryUserResponse summaryUserResponse = new SummaryUserResponse( id, firstName, lastName, bio, image );

        return summaryUserResponse;
    }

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
        user = toSummaryUserResponse( entity.getUser() );
        category = categoryToCategoryResponse( entity.getCategory() );
        comments = commentListToCommentResponseList( entity.getComments() );
        createdAt = entity.getCreatedAt();
        updatedAt = entity.getUpdatedAt();

        PostResponse postResponse = new PostResponse( id, title, content, user, category, comments, createdAt, updatedAt );

        return postResponse;
    }

    @Override
    public void updateEntityFromDto(UserRequest dto, User entity) {
        if ( dto == null ) {
            return;
        }

        if ( dto.email() != null ) {
            entity.setEmail( dto.email() );
        }
        if ( dto.firstName() != null ) {
            entity.setFirstName( dto.firstName() );
        }
        if ( dto.lastName() != null ) {
            entity.setLastName( dto.lastName() );
        }
        if ( dto.bio() != null ) {
            entity.setBio( dto.bio() );
        }
    }

    protected CategoryResponse categoryToCategoryResponse(Category category) {
        if ( category == null ) {
            return null;
        }

        Long id = null;
        String name = null;

        id = category.getId();
        name = category.getName();

        CategoryResponse categoryResponse = new CategoryResponse( id, name );

        return categoryResponse;
    }

    protected CommentResponse commentToCommentResponse(Comment comment) {
        if ( comment == null ) {
            return null;
        }

        Long id = null;
        String content = null;
        SummaryUserResponse user = null;
        Instant createdAt = null;
        Instant updatedAt = null;

        id = comment.getId();
        content = comment.getContent();
        user = toSummaryUserResponse( comment.getUser() );
        createdAt = comment.getCreatedAt();
        updatedAt = comment.getUpdatedAt();

        CommentResponse commentResponse = new CommentResponse( id, content, user, createdAt, updatedAt );

        return commentResponse;
    }

    protected List<CommentResponse> commentListToCommentResponseList(List<Comment> list) {
        if ( list == null ) {
            return null;
        }

        List<CommentResponse> list1 = new ArrayList<CommentResponse>( list.size() );
        for ( Comment comment : list ) {
            list1.add( commentToCommentResponse( comment ) );
        }

        return list1;
    }
}
