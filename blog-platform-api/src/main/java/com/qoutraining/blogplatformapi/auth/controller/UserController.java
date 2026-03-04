package com.qoutraining.blogplatformapi.auth.controller;

import com.qoutraining.blogplatformapi.auth.model.dto.UserRequest;
import com.qoutraining.blogplatformapi.auth.model.dto.UserResponse;
import com.qoutraining.blogplatformapi.auth.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/profile")
    @PreAuthorize("hasAnyRole('ADMIN', 'USER')")
    public ResponseEntity<UserResponse> myProfile() {
        return ResponseEntity.ok(userService.myProfile());
    }

    @PutMapping("/profile")
    @PreAuthorize("hasAnyRole('ADMIN', 'USER')")
    public ResponseEntity<UserResponse> updateProfile(@Valid @RequestBody UserRequest request) {
        return ResponseEntity.ok(userService.updateProfile(request));
    }

    @DeleteMapping("/{userId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteProfile(@PathVariable Long userId) {
        userService.deleteProfile(userId);
        return ResponseEntity.noContent().build();
    }

}
