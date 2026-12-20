package com.employee.Config;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.employee.entity.User;
import com.employee.repo.UserRepository;

@Service
 public class MyUserDetailsService implements UserDetailsService {

	    private final UserRepository userRepo;

	    public MyUserDetailsService(UserRepository userRepo) {
	        this.userRepo = userRepo;
	    }

	    @Override
	    public UserDetails loadUserByUsername(String username)
	            throws UsernameNotFoundException {

	        User user = userRepo.findByUsername(username);

	        System.out.println(username);

	        if (user == null) {
	            throw new UsernameNotFoundException(
	                    "This user does not exist in the DB");
	        }

	        return new UserPrincipal(user);
	    }
	}


