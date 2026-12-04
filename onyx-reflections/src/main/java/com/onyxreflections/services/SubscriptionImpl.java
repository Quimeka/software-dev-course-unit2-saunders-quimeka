package com.onyxreflections.services;

import com.onyxreflections.dto.response.SubscriptionResponseDTO;
import com.onyxreflections.exceptions.UsernameNotFoundException;
import com.onyxreflections.model.User;
import com.onyxreflections.repository.SubscriptionRepository;
import com.onyxreflections.repository.UserRepository;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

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

    }

    @Override
    public SubscriptionResponseDTO getSubscriptionByEmail(String email) {
        return null;
    }

    @Override
    public SubscriptionResponseDTO updateSubscription(String email) {
        return null;
    }

    @Override
    public SubscriptionResponseDTO cancelSubscription(String email) {
        return null;
    }

    //Validate that the user exists
    private User validateUserExists(String email) {
        return userRepository.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException("User not found for email: " + email));
    }
}
