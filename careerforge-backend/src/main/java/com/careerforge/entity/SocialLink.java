package com.careerforge.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class SocialLink {

@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)

private Long id;
private String platform;
private String url;

@ManyToOne
@JoinColumn(name="profile_id")
@JsonIgnore
private Profile profile;
}