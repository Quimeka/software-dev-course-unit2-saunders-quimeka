package com.onyxreflections.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name = "subscriptions")
public class Subscriptions {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @OneToOne
    @JoinColumn(name = "userId", referencedColumnName = "id")
    @JsonBackReference
    private User user;

    private Boolean isSubscribed;

    private Double subscriptionPrice;

    private LocalDate subscriptionStartDate;

    private LocalDate nextBillingDate;

    private LocalDate cancelDate;

    public Subscriptions() {
    }

    public Subscriptions(Integer id, User user, Boolean isSubscribed, Double subscriptionPrice, LocalDate subscriptionStartDate, LocalDate nextBillingDate, LocalDate cancelDate) {
        this.id = id;
        this.user = user;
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

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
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
