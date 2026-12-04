package com.onyxreflections.services;

import com.onyxreflections.dto.response.SubscriptionResponseDTO;
import com.onyxreflections.exceptions.SubscriptionNotFoundException;
import com.onyxreflections.exceptions.UsernameNotFoundException;
import com.onyxreflections.model.Subscription;
import com.onyxreflections.model.User;
import com.onyxreflections.repository.SubscriptionRepository;
import com.onyxreflections.repository.UserRepository;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
public class SubscriptionImpl implements SubscriptionService {

    private final ModelMapper modelMapper;
    private final UserRepository userRepository;
    private final SubscriptionRepository subscriptionRepository;

    public SubscriptionImpl(ModelMapper modelMapper, UserRepository userRepository, SubscriptionRepository subscriptionRepository) {
        this.modelMapper = modelMapper;
        this.userRepository = userRepository;
        this.subscriptionRepository = subscriptionRepository;
    }

    @Override
    public void createSubscription(User user) {
        Subscription subscription = new Subscription();
        subscription.setUser(user);
        subscription.setSubscribed(false);
        subscription.setSubscriptionPrice(0.00);
        subscription.setSubscriptionStartDate(LocalDate.now());
        subscription.setNextBillingDate(null);
        subscription.setCancelDate(null);
        subscriptionRepository.save(subscription);
    }

    @Override
    public SubscriptionResponseDTO getSubscriptionByEmail(String email) {
        User user = validateUserExists(email);
        Subscription subscription = validateSubscriptionExists(user);
        return modelMapper.map(subscription, SubscriptionResponseDTO.class);
    }

    @Override
    public SubscriptionResponseDTO updateSubscription(String email) {
        User user = validateUserExists(email);
        Subscription subscription = validateSubscriptionExists(user);
        if (subscription.getSubscribed()) {
            subscription.setSubscribed(false);
            subscription.setSubscriptionPrice(0.00);
            subscription.setNextBillingDate(null);
            subscription.setCancelDate(LocalDate.now());
        } else {
            subscription.setSubscribed(true);
            subscription.setSubscriptionPrice(9.99);
            subscription.setSubscriptionStartDate(LocalDate.now());
            subscription.setNextBillingDate(LocalDate.now().plusMonths(1));
            subscription.setCancelDate(null);
        }
        subscription = subscriptionRepository.save(subscription);
        return modelMapper.map(subscription, SubscriptionResponseDTO.class);
    }

    @Override
    public SubscriptionResponseDTO cancelSubscription(String email) {
        User user = validateUserExists(email);
        Subscription subscription = validateSubscriptionExists(user);
        if (subscription.getSubscribed()) {
            subscription.setSubscribed(false);
            subscription.setSubscriptionPrice(0.00);
            subscription.setNextBillingDate(null);
            subscription.setCancelDate(LocalDate.now());
        } else {
            return modelMapper.map(subscription, SubscriptionResponseDTO.class);
        }
        subscription = subscriptionRepository.save(subscription);
        return modelMapper.map(subscription, SubscriptionResponseDTO.class);
    }

    //Validate that the user exists
    private User validateUserExists(String email) {
        return userRepository.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException("User not found for email: " + email));
    }

    //Validate that the subscription exists
    private Subscription validateSubscriptionExists(User user) {
        return subscriptionRepository.findByUser(user).orElseThrow(() -> new SubscriptionNotFoundException("Subscription not found for user: " + user.getEmail()));
    }
}
