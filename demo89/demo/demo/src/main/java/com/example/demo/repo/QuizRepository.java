package com.example.demo.repo;

import com.example.demo.entity.exam.Category;
import com.example.demo.entity.exam.Quiz;
import org.hibernate.type.descriptor.converter.spi.JpaAttributeConverter;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface QuizRepository extends JpaRepository<Quiz,Long> {

    public List<Quiz> findBycategory(Category category);

    public List<Quiz> findByActive(Boolean b);
    public List<Quiz>  findByCategoryAndActive(Category c ,Boolean b);
}
