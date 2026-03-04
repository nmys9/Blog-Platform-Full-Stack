package com.qoutraining.blogplatformapi.auth.service.impl;

import com.qoutraining.blogplatformapi.auth.model.dto.UserRequest;
import com.qoutraining.blogplatformapi.auth.model.dto.UserResponse;
import com.qoutraining.blogplatformapi.auth.model.entity.User;
import com.qoutraining.blogplatformapi.auth.model.mapper.UserMapper;
import com.qoutraining.blogplatformapi.auth.repository.UserRepository;
import com.qoutraining.blogplatformapi.auth.service.UserService;
import com.qoutraining.blogplatformapi.common.exception.OperationNotAllowedException;
import com.qoutraining.blogplatformapi.common.exception.ResourceNotFoundException;
import com.qoutraining.blogplatformapi.common.util.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final SecurityUtils securityUtils;
    private final UserMapper userMapper;

    @Override
    public UserResponse myProfile() {
        User currentUser = securityUtils.getCurrentUser();
        return userMapper.toUserResponse(currentUser);
    }

    @Override
    @Transactional
    public UserResponse updateProfile(UserRequest request) {
        User currentUser = securityUtils.getCurrentUser();
        userMapper.updateEntityFromDto(request, currentUser);
        User updateUser = userRepository.save(currentUser);
        return userMapper.toUserResponse(updateUser);
    }

    @Override
    @Transactional
    public void deleteProfile(Long userId) {
        User user = userRepository.findById(userId).orElseThrow(
                () -> new ResourceNotFoundException("User with id: " + userId + " not found.")
        );

        User currentUser = securityUtils.getCurrentUser();

        if (!user.getPosts().isEmpty() || user.getId().equals(currentUser.getId())) {
            throw new OperationNotAllowedException("Cannot delete profile: This user has active posts.");
        }

        userRepository.delete(user);
    }
}
