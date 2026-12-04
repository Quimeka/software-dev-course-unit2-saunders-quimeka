package com.onyxreflections.dto.response;

import java.sql.Timestamp;
import java.time.LocalDate;

public class JournalEntryResponseDTO {

    private Integer journalId;
    private Integer userId;
    private String entryText;
    private String mood;
    private String depth;
    private LocalDate entryDate;
    private Timestamp createdAt;
    private Timestamp updatedAt;

    public JournalEntryResponseDTO() {
    }

    public JournalEntryResponseDTO(Integer journalId, Integer userId, String entryText, String mood, String depth, LocalDate entryDate, Timestamp createdAt, Timestamp updatedAt) {
        this.journalId = journalId;
        this.userId = userId;
        this.entryText = entryText;
        this.mood = mood;
        this.depth = depth;
        this.entryDate = entryDate;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public Integer getJournalId() {
        return journalId;
    }

    public void setJournalId(Integer journalId) {
        this.journalId = journalId;
    }

    public Integer getUserId() {
        return userId;
    }

    public void setUserId(Integer userId) {
        this.userId = userId;
    }

    public String getEntryText() {
        return entryText;
    }

    public void setEntryText(String entryText) {
        this.entryText = entryText;
    }

    public String getMood() {
        return mood;
    }

    public void setMood(String mood) {
        this.mood = mood;
    }

    public String getDepth() {
        return depth;
    }

    public void setDepth(String depth) {
        this.depth = depth;
    }

    public LocalDate getEntryDate() {
        return entryDate;
    }

    public void setEntryDate(LocalDate entryDate) {
        this.entryDate = entryDate;
    }

    public Timestamp getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Timestamp createdAt) {
        this.createdAt = createdAt;
    }

    public Timestamp getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(Timestamp updatedAt) {
        this.updatedAt = updatedAt;
    }
}
