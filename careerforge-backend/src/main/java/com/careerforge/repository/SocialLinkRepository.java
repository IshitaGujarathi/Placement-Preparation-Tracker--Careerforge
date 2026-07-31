package com.careerforge.repository;
import com.careerforge.entity.SocialLink;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SocialLinkRepository 
extends JpaRepository<SocialLink,Long>{
}