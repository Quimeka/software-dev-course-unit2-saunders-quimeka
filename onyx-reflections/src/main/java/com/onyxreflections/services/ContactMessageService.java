package com.onyxreflections.services;

import com.onyxreflections.dto.request.ContactMessageRequestDTO;
import com.onyxreflections.dto.response.ContactMessageResponseDTO;

public interface ContactMessageService {

    ContactMessageResponseDTO createContactMessage(ContactMessageRequestDTO contactMessageRequestDTO, String email);
}
