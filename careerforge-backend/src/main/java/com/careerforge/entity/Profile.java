package com.careerforge.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class Profile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String fullName;
    private String college;
    private String branch;
    private String graduationYear;
    private String email;

    @OneToOne
    @JoinColumn(name="user_id")
    @JsonIgnore
    private User user;

    @OneToMany(
        mappedBy="profile",
        cascade=CascadeType.ALL,
        orphanRemoval=true
    )
    private List<SocialLink> socialLinks;
}