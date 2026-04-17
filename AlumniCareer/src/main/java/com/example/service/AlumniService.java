package com.example.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.model.Alumni;
import com.example.repository.AlumniRepository;

@Service
public class AlumniService {

    @Autowired
    private AlumniRepository alumniRepository;

    public Alumni saveAlumni(Alumni alumni) {
        return alumniRepository.save(alumni);
    }

    public List<Alumni> getAllAlumni() {
        return alumniRepository.findAll();
    }

    public void deleteAlumni(int id) {
        alumniRepository.deleteById(id);
    }
}
