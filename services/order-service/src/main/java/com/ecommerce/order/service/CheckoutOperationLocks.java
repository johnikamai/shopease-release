package com.ecommerce.order.service;

import java.util.concurrent.locks.ReentrantLock;
import java.util.function.Supplier;
import org.springframework.stereotype.Component;

/** Serializes a request and recovery for the same intent within one service instance. */
@Component
public class CheckoutOperationLocks {
    private final ReentrantLock[] locks = java.util.stream.IntStream.range(0, 256)
            .mapToObj(i -> new ReentrantLock()).toArray(ReentrantLock[]::new);

    public <T> T execute(String key, Supplier<T> action) {
        var lock = locks[Math.floorMod(key.hashCode(), locks.length)];
        lock.lock();
        try { return action.get(); }
        finally { lock.unlock(); }
    }
}
