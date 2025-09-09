package com.example.demo.service;
import com.example.demo.entity.User;
import com.example.demo.entity.UserRole;
import org.springframework.stereotype.Service;

import java.util.Set;

@Service
public interface UserService {
    // creating user


    public User createUser(User user, Set<UserRole> userRoles) throws Exception;
    //get user by username
    public User getUser(String username);

    //delete user by id
    public  void deleteUser(Long userId);


    org.apache.catalina.User createUser(org.apache.catalina.User user, Set<Object> roles);


}
