package com.example.demo.controller;

import com.example.demo.config.JwtUtils;
import com.example.demo.entity.JwtRequest;
import com.example.demo.entity.JwtResponse;
import com.example.demo.entity.User;
import com.example.demo.service.UserService;
import com.example.demo.service.implemention.UserDetailsServiceImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
@RequestMapping("/")
@CrossOrigin("*")
public class AuthenticateController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserDetailsServiceImpl userDetailsService;

    @Autowired
    private JwtUtils jwtUtils;

    @Autowired
    private UserService userService;


    //generate token
    @PostMapping("/generate-token")
    public ResponseEntity<?> generateToken(@RequestBody JwtRequest jwtRequest) throws Exception {

        try {
            authenticate(jwtRequest.getUsername(), jwtRequest.getPassword());

        }

////
        catch (UsernameNotFoundException e) {
            e.printStackTrace();
            throw new Exception("User not found ");
        }


//
//        ///////////////authentcate
////
        UserDetails userDetails = userDetailsService.loadUserByUsername(jwtRequest.getUsername());
        String token = this.jwtUtils.generateToken(String.valueOf(userDetails));
//        System.out.println("================================");
//        System.out.println(token);
//        JwtResponse response =JwtResponse.builder()
//                .jwtToken(token)
//                .user(userDetails.getUsername()).build();
//        return  new ResponseEntity<>(response ,HttpStatus.OK);
        return ResponseEntity.ok(new JwtResponse(token));

    }



    private void authenticate(String username,String password) throws Exception {

        try{
            authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(username,password));


        }catch (DisabledException e){
            throw new Exception("USER DISABLED "+ e.getMessage());
        }catch (BadCredentialsException e){
            throw new Exception("Invalid Credentials " + e.getMessage());
        }
    }


    @GetMapping("/current-user")
    public User getCurrentUser(Principal principal){
        System.out.println("============================== ");

       return  ((User)this.userDetailsService.loadUserByUsername(principal.getName()));
    }
}
