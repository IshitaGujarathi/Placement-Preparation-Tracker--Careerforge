package com.careerforge.service;

import com.careerforge.entity.StudyLog;

import java.util.List;

public interface StudyLogService {

    StudyLog add(StudyLog log, String email);

    List<StudyLog> getAll(String email);

    StudyLog getById(Long id, String email);

    StudyLog update(Long id, StudyLog log, String email);

    void delete(Long id, String email);

}
