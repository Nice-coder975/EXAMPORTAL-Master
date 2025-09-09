package com.example.demo.service.implemention;
import com.example.demo.entity.User;
import com.example.demo.entity.UserRole;
import com.example.demo.helper.UserFoundException;
import com.example.demo.repo.RoleRepository;
import com.example.demo.repo.UserRepository;
import com.example.demo.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Set;
@Service
 public  class UserServicesImpel implements UserService {
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private RoleRepository roleRepository;

    @Override
    public User createUser(User user, Set<UserRole> userRoles) throws Exception {

        User local = (User) this.userRepository.findByUsername(user.getUsername());
        if(local!=null){
            System.out.println("User is already there !");
            throw new UserFoundException();
        }else{
            // user create
             for(UserRole ur: userRoles){
                roleRepository.save(ur.getRole());
            }
            user.getUserRoles().addAll(userRoles);
            local = this.userRepository.save(user);
        }
        return local;
    }
// getting user by username
    @Override
    public User getUser(String username) {
        return  this.userRepository.findByUsername(username);
    }

    @Override
    public void deleteUser(Long userId) {
        this.userRepository.deleteById(userId);
    }

    @Override
    public org.apache.catalina.User createUser(org.apache.catalina.User user, Set<Object> roles) {
        return null;
    }
}
