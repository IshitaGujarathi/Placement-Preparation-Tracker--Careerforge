package com.careerforge.service;

import com.careerforge.entity.Project;
import com.careerforge.entity.User;
import com.careerforge.exception.ResourceNotFoundException;
import com.careerforge.repository.ProjectRepository;
import com.careerforge.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProjectServiceImpl implements ProjectService {

    private final ProjectRepository projectRepository;
    private final UserRepository userRepository;

    @Override
    public Project create(Project project, String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        project.setId(null);
        project.setUser(user);

        return projectRepository.save(project);
    }

    @Override
    public List<Project> getAll(String email) {
        return projectRepository.findByUser_Email(email);
    }

    @Override
    public Project getById(Long id, String email) {
        return projectRepository.findByIdAndUser_Email(id, email)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));
    }

    @Override
    public Project update(Long id, Project project, String email) {

        Project existing = getById(id, email);

        existing.setProjectName(project.getProjectName());
        existing.setDescription(project.getDescription());
        existing.setGithubLink(project.getGithubLink());
        existing.setStatus(project.getStatus());

        return projectRepository.save(existing);
    }

    @Override
    public void delete(Long id, String email) {
        Project existing = getById(id, email);
        projectRepository.delete(existing);
    }
}
