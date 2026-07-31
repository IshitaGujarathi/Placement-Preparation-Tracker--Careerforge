package com.careerforge.dto;


import lombok.Data;

import java.util.List;


@Data
public class ProfileRequest {


    private String fullName;

    private String email;

    private String college;

    private String branch;

    private String graduationYear;


    private List<SocialLinkRequest> socialLinks;


}