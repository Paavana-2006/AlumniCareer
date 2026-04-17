package com.example.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.model.Alumni;

public interface AlumniRepository extends JpaRepository<Alumni, Integer> {

}
