package com.careerforge.controller;

import com.careerforge.entity.Project;
import com.careerforge.service.ProjectService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/projects")
@RequiredArgsConstructor
public class ProjectController {

    private final ProjectService projectService;

    @PostMapping
    public Project create(@RequestBody Project project, Authentication authentication) {
        return projectService.create(project, authentication.getName());
    }

    @GetMapping
    public List<Project> getAll(Authentication authentication) {
        return projectService.getAll(authentication.getName());
    }

    @GetMapping("/{id}")
    public Project getById(@PathVariable Long id, Authentication authentication) {
        return projectService.getById(id, authentication.getName());
    }

    @PutMapping("/{id}")
    public Project update(@PathVariable Long id,
                          @RequestBody Project project,
                          Authentication authentication) {
        return projectService.update(id, project, authentication.getName());
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id, Authentication authentication) {
        projectService.delete(id, authentication.getName());
        return "Project Deleted Successfully";
    }
}
