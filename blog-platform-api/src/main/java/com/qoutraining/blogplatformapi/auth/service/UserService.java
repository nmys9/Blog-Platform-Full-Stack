package com.qoutraining.blogplatformapi.auth.service;

import com.qoutraining.blogplatformapi.auth.model.dto.UserRequest;
import com.qoutraining.blogplatformapi.auth.model.dto.UserResponse;

public interface UserService {
    UserResponse myProfile();
    UserResponse updateProfile(UserRequest request);
    void deleteProfile(Long userId);
}
