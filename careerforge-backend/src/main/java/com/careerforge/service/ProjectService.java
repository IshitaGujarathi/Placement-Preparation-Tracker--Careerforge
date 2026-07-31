package com.careerforge.service;

import com.careerforge.entity.Project;

import java.util.List;

public interface ProjectService {

    Project create(Project project, String email);

    List<Project> getAll(String email);

    Project getById(Long id, String email);

    Project update(Long id, Project project, String email);

    void delete(Long id, String email);

}
