package com.example.demo.config;

import com.example.demo.service.implemention.UserDetailsServiceImpl;
import io.jsonwebtoken.ExpiredJwtException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.apache.catalina.User;
import org.apache.catalina.core.ApplicationContext;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import java.io.IOException;
//////////////////////////////////////////////
import org.springframework.stereotype.Component;


@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    // new hai

    private Logger logger = LoggerFactory.getLogger(OncePerRequestFilter.class);




    @Autowired
    private UserDetailsServiceImpl userDetailsServiceImpl;

    @Autowired
    private JwtUtils jwtUtil;



    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {

       final String requestTokenHeader = request.getHeader("Authorization");
//        logger.info("Header : {}", requestTokenHeader);
        System.out.println(requestTokenHeader);
        String username = null;

        String jwtToken = null;

        if (requestTokenHeader != null && requestTokenHeader.startsWith("Bearer ")) {
            //yes
            jwtToken = requestTokenHeader.substring(7);

//            username=jwtUtil.extractUsername(jwtToken);
            try {
//                                      getUsernameFromToken

                username = this.jwtUtil.extractUsername(jwtToken);

                logger.info("Extracted Token :"+ jwtToken);
            } catch (ExpiredJwtException e) {
                e.printStackTrace();
                logger.info("Jwt token has expired ");
            } catch (Exception e) {
                e.printStackTrace();
                System.out.println("error");
            }


        } else {
            logger.info("Invalid token, not start with bearer string ");
        }
//        System.out.println("================================================");
//        System.out.println(username);
        //validated
        if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {
            UserDetails userDetails = this.userDetailsServiceImpl.loadUserByUsername(username);
            Boolean validateToken=this.jwtUtil.validateToken(jwtToken, String.valueOf(userDetails));

            if (jwtUtil.validateToken(jwtToken, String.valueOf(userDetails))) {

                //token is valid
                UsernamePasswordAuthenticationToken usernamePasswordAuthentication = new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());
                usernamePasswordAuthentication.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                SecurityContextHolder.getContext().setAuthentication(usernamePasswordAuthentication);
            }
        } else {
            logger.info("Token is not valid");
        }

        filterChain.doFilter(request,response);

    }



}
