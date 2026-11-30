package com.onyxreflections.dto.response;

import java.sql.Timestamp;

public class ContactMessageResponseDTO {
    private Integer messageId;
    private Integer userId;
    private String messageText;
    private Timestamp createdAt;

    public ContactMessageResponseDTO() {
    }

    public ContactMessageResponseDTO(Integer messageId, Integer userId, String messageText, Timestamp createdAt) {
        this.messageId = messageId;
        this.userId = userId;
        this.messageText = messageText;
        this.createdAt = createdAt;
    }

    public Integer getMessageId() {
        return messageId;
    }

    public void setMessageId(Integer messageId) {
        this.messageId = messageId;
    }

    public Integer getUserId() {
        return userId;
    }

    public void setUserId(Integer userId) {
        this.userId = userId;
    }

    public String getMessageText() {
        return messageText;
    }

    public void setMessageText(String messageText) {
        this.messageText = messageText;
    }

    public Timestamp getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Timestamp createdAt) {
        this.createdAt = createdAt;
    }
}
