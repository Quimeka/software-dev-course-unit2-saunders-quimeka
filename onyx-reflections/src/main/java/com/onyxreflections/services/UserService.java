package com.onyxreflections.services;

import com.onyxreflections.dto.UserDTO;

public interface UserService {

    //Create a new user
    UserDTO createUser(UserDTO userDTO);

    //get user by email
    UserDTO getUserByEmail(String email);

    //get user by id
    UserDTO getUserById(Integer id);

    //update user profile
    UserDTO updateUserProfile(Integer id, UserDTO userDTO);

    //update user profile preferences
    UserDTO updateUserPreferences(Integer id, String theme, String font);

    //delete user by id
    void deleteUser(Integer id);

    //update user password
    void updateUserPassword(Integer id, String currentPassword, String newPassword);
}
