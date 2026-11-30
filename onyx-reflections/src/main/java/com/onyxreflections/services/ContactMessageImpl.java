package com.onyxreflections.services;

import com.onyxreflections.dto.request.ContactMessageRequestDTO;
import com.onyxreflections.dto.response.ContactMessageResponseDTO;
import com.onyxreflections.exceptions.UsernameNotFoundException;
import com.onyxreflections.model.ContactMessage;
import com.onyxreflections.model.User;
import com.onyxreflections.repository.ContactMessageRepository;
import com.onyxreflections.repository.UserRepository;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

@Service
public class ContactMessageImpl implements ContactMessageService {

    private final ModelMapper modelMapper;
    private final UserRepository userRepository;
    private final ContactMessageRepository contactMessageRepository;

    public ContactMessageImpl(ModelMapper modelMapper, UserRepository userRepository, ContactMessageRepository contactMessageRepository) {
        this.modelMapper = modelMapper;
        this.userRepository = userRepository;
        this.contactMessageRepository = contactMessageRepository;
    }

    @Override
    public ContactMessageResponseDTO createContactMessage(ContactMessageRequestDTO contactMessageRequestDTO, String email) {
        User user = validateUserExists(email);
        ContactMessage contactMessage = modelMapper.map(contactMessageRequestDTO, ContactMessage.class);
        contactMessage.setUser(user);
        contactMessage = contactMessageRepository.save(contactMessage);
        return modelMapper.map(contactMessage, ContactMessageResponseDTO.class);
    }

    //Validate that the user exists
    private User validateUserExists(String email) {
        return userRepository.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException("User not found for email: " + email));
    }
}
