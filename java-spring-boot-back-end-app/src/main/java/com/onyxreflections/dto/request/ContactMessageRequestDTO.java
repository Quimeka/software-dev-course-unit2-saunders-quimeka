package com.onyxreflections.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class ContactMessageRequestDTO {
    @NotBlank(message = "Message is required.")
    @Size(min = 1, message = "Message should not be blank.")
    private String messageText;

    public ContactMessageRequestDTO() {
    }

    public ContactMessageRequestDTO(String messageText) {
        this.messageText = messageText;
    }

    public String getMessageText() {
        return messageText;
    }

    public void setMessageText(String messageText) {
        this.messageText = messageText;
    }
}
