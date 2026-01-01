package com.example.demo.service;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.example.demo.model.Event;
import com.example.demo.repository.EventRepository;

@Service
public class EventService {
    private final EventRepository repository;

    public EventService(EventRepository repository) {
        this.repository = repository;
    }

    public Page<Event> getAllEvents(Pageable pageable) {
        return repository.findAll(pageable);
    }
    
    public Event saveEvent(Event event) {
        return repository.save(event);
    }
    
    public void deleteEvent(Long id) {
        if (!repository.existsById(id)) {
            throw new IllegalArgumentException("Event not found with id: " + id);
        }
        repository.deleteById(id);
    }

    public Optional<Event> getEventById(Long id) {
        return repository.findById(id);
    }
}