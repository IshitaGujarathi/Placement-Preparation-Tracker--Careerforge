package com.careerforge.service;


import com.careerforge.entity.Profile;



public interface ProfileService {


    Profile getProfile(String email);


    Profile updateProfile(String email, Profile profile);


}