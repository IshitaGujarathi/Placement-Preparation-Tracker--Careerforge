package com.careerforge.controller;

import com.careerforge.entity.StudyLog;
import com.careerforge.service.StudyLogService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/studylogs")
@RequiredArgsConstructor
public class StudyLogController {

    private final StudyLogService service;

    @PostMapping
    public StudyLog add(@RequestBody StudyLog log, Authentication authentication) {
        return service.add(log, authentication.getName());
    }

    @GetMapping
    public List<StudyLog> getAll(Authentication authentication) {
        return service.getAll(authentication.getName());
    }

    @GetMapping("/{id}")
    public StudyLog getById(@PathVariable Long id, Authentication authentication) {
        return service.getById(id, authentication.getName());
    }

    @PutMapping("/{id}")
    public StudyLog update(@PathVariable Long id,
                           @RequestBody StudyLog log,
                           Authentication authentication) {
        return service.update(id, log, authentication.getName());
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id, Authentication authentication) {

        service.delete(id, authentication.getName());

        return "Study Log deleted successfully.";

    }

}
