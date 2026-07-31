package com.careerforge.controller;

import com.careerforge.entity.Profile;
import com.careerforge.service.ProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/profile")
@RequiredArgsConstructor
public class ProfileController {

    private final ProfileService profileService;

    @GetMapping("/me")
    public Profile getProfile(Authentication authentication) {
        String email = authentication.getName();
        return profileService.getProfile(email);
    }

    @PutMapping("/update")
    public Profile updateProfile(Authentication authentication, @RequestBody Profile profile) {
        String email = authentication.getName();
        return profileService.updateProfile(email, profile);
    }

}
