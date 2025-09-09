package com.example.demo;

import com.example.demo.entity.Role;
import com.example.demo.entity.User;
import com.example.demo.entity.UserRole;
import com.example.demo.helper.UserFoundException;
import com.example.demo.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashSet;
import java.util.Set;

@SpringBootApplication
@RestController
public class   DemoApplication implements CommandLineRunner {
	@Autowired
      private UserService userService;

	@Autowired
	private BCryptPasswordEncoder bCryptPasswordEncoder;

	public static void main(String[] args) {

		SpringApplication.run(DemoApplication.class, args);
	}

//	@GetMapping
//	public String sayHello()  {
//		return "hello Spring boot";
//	}

	@Override
	public void run(String... args) throws Exception {
		try {
			System.out.println("starting code");
			User user = new User();
////
////
			user.setFirstName("Nishant");
			user.setLastName("Kumar");
			user.setUsername("nishant200");
			user.setPassword(this.bCryptPasswordEncoder.encode("abc"));
			user.setEmail("abc@gmail.com");
			user.setProfile("default.png");
			Role role1 = new Role();
			role1.setRoleId(44L);
			role1.setRoleName("ADMIN");

	 		Set<UserRole> userRoleSet = new HashSet<>();
			UserRole userRole = new UserRole();
			userRole.setRole(role1);
			userRole.setUser(user);

			userRoleSet.add(userRole);

			User user1 = this.userService.createUser(user, userRoleSet);
			System.out.println(user1.getUsername());
		} catch (UserFoundException e){
			e.printStackTrace();
		}
	}
}
