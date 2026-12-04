package com.onyxreflections.dto.response;

import java.time.LocalDate;

public class SubscriptionResponseDTO {
    private Integer id;
    private Integer userId;
    private Boolean isSubscribed;
    private Double subscriptionPrice;
    private LocalDate subscriptionStartDate;
    private LocalDate nextBillingDate;
    private LocalDate cancelDate;

    public SubscriptionResponseDTO() {
    }

    public SubscriptionResponseDTO(Integer id, Integer userId, Boolean isSubscribed, Double subscriptionPrice, LocalDate subscriptionStartDate, LocalDate nextBillingDate, LocalDate cancelDate) {
        this.id = id;
        this.userId = userId;
        this.isSubscribed = isSubscribed;
        this.subscriptionPrice = subscriptionPrice;
        this.subscriptionStartDate = subscriptionStartDate;
        this.nextBillingDate = nextBillingDate;
        this.cancelDate = cancelDate;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public Integer getUserId() {
        return userId;
    }

    public void setUserId(Integer userId) {
        this.userId = userId;
    }

    public Boolean getSubscribed() {
        return isSubscribed;
    }

    public void setSubscribed(Boolean subscribed) {
        isSubscribed = subscribed;
    }

    public Double getSubscriptionPrice() {
        return subscriptionPrice;
    }

    public void setSubscriptionPrice(Double subscriptionPrice) {
        this.subscriptionPrice = subscriptionPrice;
    }

    public LocalDate getSubscriptionStartDate() {
        return subscriptionStartDate;
    }

    public void setSubscriptionStartDate(LocalDate subscriptionStartDate) {
        this.subscriptionStartDate = subscriptionStartDate;
    }

    public LocalDate getNextBillingDate() {
        return nextBillingDate;
    }

    public void setNextBillingDate(LocalDate nextBillingDate) {
        this.nextBillingDate = nextBillingDate;
    }

    public LocalDate getCancelDate() {
        return cancelDate;
    }

    public void setCancelDate(LocalDate cancelDate) {
        this.cancelDate = cancelDate;
    }
}
