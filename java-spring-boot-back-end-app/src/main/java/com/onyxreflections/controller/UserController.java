package com.onyxreflections.controller;

import com.onyxreflections.dto.UserDTO;
import com.onyxreflections.dto.request.AppearanceUpdateRequestDTO;
import com.onyxreflections.dto.request.PasswordUpdateRequestDTO;
import com.onyxreflections.dto.request.UserUpdateRequestDTO;
import com.onyxreflections.dto.response.UserResponseDTO;
import com.onyxreflections.exceptions.UserNotValidatedException;
import com.onyxreflections.services.CustomUserDetailsService;
import com.onyxreflections.services.UserService;
import com.onyxreflections.utils.JwtTokenUtil;
import jakarta.validation.Valid;
import org.modelmapper.ModelMapper;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final ModelMapper modelMapper;
    private final UserService userService;
    private final CustomUserDetailsService customUserDetailsService;
    private final JwtTokenUtil jwtTokenUtil;


    public UserController(UserService userService, ModelMapper modelMapper, CustomUserDetailsService customUserDetailsService, JwtTokenUtil jwtTokenUtil) {
        this.userService = userService;
        this.modelMapper = modelMapper;
        this.customUserDetailsService = customUserDetailsService;
        this.jwtTokenUtil = jwtTokenUtil;
    }

    // Retrieve a specific user using their id
    // GET http://localhost:8080/api/users/details/1
    @GetMapping(value = "/details/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getUserById(@PathVariable int id, Authentication authentication) {
        verifyUserOwnership(id, authentication);
        UserDTO userDTO = userService.getUserById(id);
        return new ResponseEntity<>(mapToUserResponse(userDTO), HttpStatus.OK); // 200
    }

    // Retrieve a specific user using their email
    // GET http://localhost:8080/api/users/email/user@example.com
    @GetMapping(value = "/email/{email}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getUserByEmail(@PathVariable String email, Authentication authentication) {
        if (!authentication.getName().equalsIgnoreCase(email)) {
            throw new UserNotValidatedException("Access denied");
        }
        UserDTO userDTO = userService.getUserByEmail(email);
        return new ResponseEntity<>(mapToUserResponse(userDTO), HttpStatus.OK); // 200
    }

    // Update user profile details
    // PUT http://localhost:8080/api/users/update/1
    @PutMapping(value = "/update/{id}", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> updateUser(@PathVariable int id, @Valid @RequestBody UserUpdateRequestDTO userUpdateRequest, Authentication authentication) {
        verifyUserOwnership(id, authentication);
        String oldEmail = userService.getUserById(id).getEmail(); // Store the old email before updating
        UserDTO userDTO = mapToUserDTO(userUpdateRequest);
        userDTO = userService.updateUserProfile(id, userDTO);
        UserResponseDTO response = mapToUserResponse(userDTO);

        if (!oldEmail.equals(userDTO.getEmail())) {
            final UserDetails userDetails = customUserDetailsService.loadUserByUsername(userDTO.getEmail());
            final String newToken = jwtTokenUtil.generateToken(userDetails);
            response.setToken(newToken);
        }
        return new ResponseEntity<>(response, HttpStatus.OK); // 200
    }

    // Update user theme and font preferences
    // PUT http://localhost:8080/api/users/appearance/1
    @PutMapping(value = "/appearance/{id}", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> updateAppearance(@PathVariable int id, @Valid @RequestBody AppearanceUpdateRequestDTO appearanceRequest, Authentication authentication) {
        verifyUserOwnership(id, authentication);
        UserDTO userDTO = userService.updateUserPreferences(id, appearanceRequest.getTheme(), appearanceRequest.getFont());
        return new ResponseEntity<>(mapToUserResponse(userDTO), HttpStatus.OK); // 200
    }

    // Update user password
    // PUT http://localhost:8080/api/users/password/1
    @PutMapping(value = "/password/{id}", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> updatePassword(@PathVariable int id, @Valid @RequestBody PasswordUpdateRequestDTO passwordRequest, Authentication authentication) {
        verifyUserOwnership(id, authentication);
        userService.updateUserPassword(id, passwordRequest.getCurrentPassword(), passwordRequest.getNewPassword());
        return new ResponseEntity<>(HttpStatus.NO_CONTENT); // 204
    }

    // Delete an existing user from the database
    // DELETE http://localhost:8080/api/users/delete/1
    @DeleteMapping(value = "/delete/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable int id, Authentication authentication) {
        verifyUserOwnership(id, authentication);
        userService.deleteUser(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT); // 204
    }

    // Verify the authenticated user matches the provided user id
    private void verifyUserOwnership(int id, Authentication authentication) {
        UserDTO currentUser = userService.getUserByEmail(authentication.getName());
        if (!currentUser.getId().equals(id)) {
            throw new UserNotValidatedException("Access denied");
        }
    }

    // Mapper method to map values from request to DTO
    private UserDTO mapToUserDTO(UserUpdateRequestDTO userUpdateRequest) {
        return modelMapper.map(userUpdateRequest, UserDTO.class);
    }

    // Mapper method to map values from DTO to response
    private UserResponseDTO mapToUserResponse(UserDTO userDTO) {
        return modelMapper.map(userDTO, UserResponseDTO.class);
    }
}
