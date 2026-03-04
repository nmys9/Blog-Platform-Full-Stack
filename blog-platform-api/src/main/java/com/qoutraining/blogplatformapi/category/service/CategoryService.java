package com.qoutraining.blogplatformapi.category.service;

import com.qoutraining.blogplatformapi.category.model.dto.CategoryRequest;
import com.qoutraining.blogplatformapi.category.model.dto.CategoryResponse;

import java.util.List;

public interface CategoryService {
    List<CategoryResponse> getAll();
    CategoryResponse getCategoryById(Long id);
    CategoryResponse createCategory(CategoryRequest request);
    CategoryResponse updateCategory(Long id, CategoryRequest request);
    void deleteCategory(Long id);
}
