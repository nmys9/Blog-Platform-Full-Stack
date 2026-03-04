package com.qoutraining.blogplatformapi.category.service.impl;

import com.qoutraining.blogplatformapi.category.model.dto.CategoryRequest;
import com.qoutraining.blogplatformapi.category.model.dto.CategoryResponse;
import com.qoutraining.blogplatformapi.category.model.entity.Category;
import com.qoutraining.blogplatformapi.category.model.mapper.CategoryMapper;
import com.qoutraining.blogplatformapi.category.repository.CategoryRepository;
import com.qoutraining.blogplatformapi.category.service.CategoryService;
import com.qoutraining.blogplatformapi.common.exception.DuplicateResourceException;
import com.qoutraining.blogplatformapi.common.exception.OperationNotAllowedException;
import com.qoutraining.blogplatformapi.common.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;
    private final CategoryMapper categoryMapper;

    @Override
    public List<CategoryResponse> getAll() {
        return categoryRepository.findAll().stream()
                .map(categoryMapper::toResponse)
                .toList();
    }

    @Override
    public CategoryResponse getCategoryById(Long id) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category with id  " + id + " not found "));
        return categoryMapper.toResponse(category);
    }

    @Override
    @Transactional
    public CategoryResponse createCategory(CategoryRequest request) {
        if (categoryRepository.existsByName(request.name())) {
            throw new DuplicateResourceException("Category name " + request.name() + " already exists.");
        }

        Category category = categoryMapper.toEntity(request);
        category = categoryRepository.save(category);
        return categoryMapper.toResponse(category);
    }

    @Override
    @Transactional
    public CategoryResponse updateCategory(Long id, CategoryRequest request) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category with id " + id + " not found"));

        categoryRepository.findByName(request.name())
                .ifPresent(existing -> {
                    if (!existing.getId().equals(id)){
                        throw new DuplicateResourceException("Category name already exists");
                    }
                });

        categoryMapper.updateEntityFromDto(request, category);
        category = categoryRepository.save(category);
        return categoryMapper.toResponse(category);
    }

    @Override
    @Transactional
    public void deleteCategory(Long id) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category with id " + id + " not found"));

        if (!category.getPosts().isEmpty()){
            throw new OperationNotAllowedException("Cannot delete category because it contains posts. Please move or delete the posts first.");
        }

        categoryRepository.delete(category);
    }
}
