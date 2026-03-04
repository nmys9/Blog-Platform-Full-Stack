package com.qoutraining.blogplatformapi.category.model.mapper;

import com.qoutraining.blogplatformapi.category.model.dto.CategoryRequest;
import com.qoutraining.blogplatformapi.category.model.dto.CategoryResponse;
import com.qoutraining.blogplatformapi.category.model.entity.Category;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-03-03T14:23:10+0300",
    comments = "version: 1.6.3, compiler: javac, environment: Java 22.0.2 (Oracle Corporation)"
)
@Component
public class CategoryMapperImpl implements CategoryMapper {

    @Override
    public Category toEntity(CategoryRequest dto) {
        if ( dto == null ) {
            return null;
        }

        Category.CategoryBuilder<?, ?> category = Category.builder();

        category.name( dto.name() );

        return category.build();
    }

    @Override
    public CategoryResponse toResponse(Category entity) {
        if ( entity == null ) {
            return null;
        }

        Long id = null;
        String name = null;

        id = entity.getId();
        name = entity.getName();

        CategoryResponse categoryResponse = new CategoryResponse( id, name );

        return categoryResponse;
    }

    @Override
    public void updateEntityFromDto(CategoryRequest dto, Category entity) {
        if ( dto == null ) {
            return;
        }

        if ( dto.name() != null ) {
            entity.setName( dto.name() );
        }
    }
}
