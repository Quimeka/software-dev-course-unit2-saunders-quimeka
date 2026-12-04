package com.onyxreflections.services;

import com.onyxreflections.dto.response.SubscriptionResponseDTO;
import com.onyxreflections.model.User;

public interface SubscriptionService {

    void createSubscription(User user);

    SubscriptionResponseDTO getSubscriptionByEmail(String email);

    SubscriptionResponseDTO updateSubscription(String email);

    SubscriptionResponseDTO cancelSubscription(String email);

}
