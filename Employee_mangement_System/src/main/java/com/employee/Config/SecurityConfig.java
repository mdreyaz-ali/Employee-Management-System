package com.employee.Config;
import org.springframework.context.annotation.Configuration;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
@Configuration
public class SecurityConfig {
	   @Bean
	    public BCryptPasswordEncoder bCryptPasswordEncoder() {
	        return new BCryptPasswordEncoder();
	    }

	    @Bean
	    public SecurityFilterChain securityFilterChain(HttpSecurity http)
	            throws Exception {

	        return http
	                .csrf(AbstractHttpConfigurer::disable)
	                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
	                .authorizeHttpRequests(auth -> auth
	                        .requestMatchers("/login", "/register").permitAll()
	                        .anyRequest().permitAll()
	                )
	                .build();
	    }

	    @Bean
	    public CorsConfigurationSource corsConfigurationSource() {

	        CorsConfiguration configuration = new CorsConfiguration();

	        configuration.setAllowedOrigins(
	                List.of("http://localhost:5173")
	        );

	        configuration.setAllowedMethods(
	                List.of("GET", "POST", "PUT", "DELETE")
	        );

	        configuration.setAllowedHeaders(
	                List.of("*")
	        );

	        configuration.setAllowCredentials(true);

	        UrlBasedCorsConfigurationSource source =
	                new UrlBasedCorsConfigurationSource();

	        source.registerCorsConfiguration("/**", configuration);

	        return source;
	    }
	}


