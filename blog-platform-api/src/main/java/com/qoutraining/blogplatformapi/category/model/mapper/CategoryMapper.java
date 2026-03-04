package com.qoutraining.blogplatformapi.category.model.mapper;

import com.qoutraining.blogplatformapi.category.model.dto.CategoryRequest;
import com.qoutraining.blogplatformapi.category.model.dto.CategoryResponse;
import com.qoutraining.blogplatformapi.category.model.entity.Category;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring",
        unmappedTargetPolicy = ReportingPolicy.IGNORE,
        nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE
)
public interface CategoryMapper {

    Category toEntity(CategoryRequest dto);

    CategoryResponse toResponse(Category entity);

    void updateEntityFromDto(CategoryRequest dto, @MappingTarget Category entity);
}
