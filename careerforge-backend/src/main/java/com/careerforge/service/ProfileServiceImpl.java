package com.careerforge.service;


import com.careerforge.entity.Profile;
import com.careerforge.entity.SocialLink;
import com.careerforge.repository.ProfileRepository;

import org.springframework.stereotype.Service;

import java.util.List;



@Service
public class ProfileServiceImpl implements ProfileService {


    private final ProfileRepository profileRepository;


    public ProfileServiceImpl(ProfileRepository profileRepository){

        this.profileRepository = profileRepository;

    }





    @Override
    public Profile getProfile(String email){


        return profileRepository
                .findByEmail(email)
                .orElse(null);

    }







    @Override
    public Profile updateProfile(
            String email,
            Profile profile
    ){



        Profile existingProfile =
                profileRepository
                .findByEmail(email)
                .orElse(null);




        if(existingProfile == null){

            profile.setEmail(email);

            setSocialProfile(profile);

            return profileRepository.save(profile);

        }






        existingProfile.setFullName(
                profile.getFullName()
        );


        existingProfile.setCollege(
                profile.getCollege()
        );


        existingProfile.setBranch(
                profile.getBranch()
        );


        existingProfile.setGraduationYear(
                profile.getGraduationYear()
        );




        existingProfile.setSocialLinks(
                profile.getSocialLinks()
        );



        setSocialProfile(existingProfile);




        return profileRepository.save(existingProfile);

    }








    private void setSocialProfile(Profile profile){


        if(profile.getSocialLinks()!=null){


            for(SocialLink link:
                    profile.getSocialLinks()){


                link.setProfile(profile);

            }

        }


    }



}