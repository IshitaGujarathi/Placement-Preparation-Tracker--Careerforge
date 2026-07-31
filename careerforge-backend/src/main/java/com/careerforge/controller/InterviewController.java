package com.careerforge.controller;

import com.careerforge.entity.Interview;
import com.careerforge.service.InterviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/interviews")
@RequiredArgsConstructor
public class InterviewController {

    private final InterviewService service;

    @PostMapping
    public Interview add(@RequestBody Interview interview, Authentication authentication) {
        return service.add(interview, authentication.getName());
    }

    @GetMapping
    public List<Interview> getAll(Authentication authentication) {
        return service.getAll(authentication.getName());
    }

    @GetMapping("/{id}")
    public Interview getById(@PathVariable Long id, Authentication authentication) {
        return service.getById(id, authentication.getName());
    }

    @PutMapping("/{id}")
    public Interview update(@PathVariable Long id,
                            @RequestBody Interview interview,
                            Authentication authentication) {
        return service.update(id, interview, authentication.getName());
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id, Authentication authentication) {
        service.delete(id, authentication.getName());
        return "Interview deleted successfully.";
    }
}
