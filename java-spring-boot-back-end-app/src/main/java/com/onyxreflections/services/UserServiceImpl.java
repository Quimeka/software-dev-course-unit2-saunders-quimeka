package com.onyxreflections.services;

import com.onyxreflections.dto.UserDTO;
import com.onyxreflections.exceptions.ItemAlreadyExistsException;
import com.onyxreflections.model.User;
import com.onyxreflections.repository.UserRepository;
import org.modelmapper.ModelMapper;
import org.springframework.security.authentication.BadCredentialsException;
import com.onyxreflections.exceptions.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserServiceImpl implements UserService {

    private final ModelMapper modelMapper;
    private final UserRepository userRepository;
    private final SubscriptionService subscriptionService;
    private final PasswordEncoder encoder;

    public UserServiceImpl(ModelMapper modelMapper, UserRepository userRepository, SubscriptionService subscriptionService, PasswordEncoder encoder) {
        this.modelMapper = modelMapper;
        this.userRepository = userRepository;
        this.subscriptionService = subscriptionService;
        this.encoder = encoder;
    }

    @Override
    public UserDTO getUserByEmail(String email) {
        User user = userRepository.findByEmail(email).orElse(null);
        if (user == null) {
            throw new UsernameNotFoundException("User not found for email: " + email);
        }
        return mapToUserDTO(user);
    }

    @Override
    public UserDTO getUserById(Integer id) {
        User user = userRepository.findById(id).orElse(null);
        if (user == null) {
            throw new UsernameNotFoundException("User not found for id: " + id);
        }
        return mapToUserDTO(user);
    }

    @Override
    public UserDTO updateUserProfile(Integer id, UserDTO userDTO) {
        User user = userRepository.findById(id).orElse(null);
        if (user == null) {
            throw new UsernameNotFoundException("User not found for id: " + id);
        }
        user.setFirstName(userDTO.getFirstName());
        user.setLastName(userDTO.getLastName());

        //Check if email is being updated and confirm it does not already exist in the database
        if(!user.getEmail().equals(userDTO.getEmail()) && userRepository.existsByEmail(userDTO.getEmail())) {
            throw new ItemAlreadyExistsException("Profile already exists for " + userDTO.getEmail());
        }
        user.setEmail(userDTO.getEmail());
        user = userRepository.save(user);
        return mapToUserDTO(user);
    }

    @Override
    public UserDTO updateUserPreferences(Integer id, String theme, String font){
        User user = userRepository.findById(id).orElse(null);
        if (user == null) {
            throw new UsernameNotFoundException("User not found for id: " + id);
        }
        user.setTheme(theme);
        user.setFont(font);
        user = userRepository.save(user);
        return mapToUserDTO(user);
    }

    @Override
    public void deleteUser(Integer id) {
        User user = userRepository.findById(id).orElse(null);
        if (user == null) {
            throw new UsernameNotFoundException("User not found for id: " + id);
        }
        userRepository.delete(user);
    }

    @Override
    public void updateUserPassword(Integer id, String currentPassword, String newPassword) {
        User user = userRepository.findById(id).orElse(null);
        if (user == null) {
            throw new UsernameNotFoundException("User not found for id: " + id);
        }
        if (!encoder.matches(currentPassword, user.getPassword())) {
            throw new BadCredentialsException("Current password is incorrect");
        }
        user.setPassword(encoder.encode(newPassword));
        userRepository.save(user);
    }

    @Override
    public UserDTO createUser(UserDTO userDTO) {
        if (userRepository.existsByEmail(userDTO.getEmail())) {
            throw new ItemAlreadyExistsException("Profile already exists for " + userDTO.getEmail());
        }
        userDTO.setPassword(encoder.encode(userDTO.getPassword()));
        User user = mapToUserEntity(userDTO);

        //Updated to set default theme and font
        if (user.getTheme() == null || user.getTheme().isBlank()) {
            user.setTheme("default");
        }
        if (user.getFont() == null || user.getFont().isBlank()) {
            user.setFont("Georgia");
        }
        user = userRepository.save(user);

        subscriptionService.createSubscription(user);

        return mapToUserDTO(user);
    }
    // Map values from entity to DTO
    private UserDTO mapToUserDTO(User userEntity) {
        return modelMapper.map(userEntity, UserDTO.class);
    }

    // Map values from DTO to entity
    private User mapToUserEntity(UserDTO userDTO) {
        return modelMapper.map(userDTO, User.class);
    }
}
