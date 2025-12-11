'use client'; 

import React, { useState } from 'react';

const API_URL = 'http://localhost:8080/api/v1/ask'; 

export default function AIAssistantForm() {
    const [prompt, setPrompt] = useState('');
    const [response, setResponse] = useState('Type your prompt and click Send...');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault(); 
        if (!prompt) return;

        setIsLoading(true);
        setResponse('Waiting for Gemini response...');

        try {
            const res = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    // MUST be text/plain to match your Spring @RequestBody String prompt
                    'Content-Type': 'text/plain', 
                },
                // The body is the raw string content of the prompt
                body: prompt, 
            });

            if (!res.ok) {
                const errorText = await res.text();
                throw new Error(`API Request Failed: ${res.status} - ${errorText}`);
            }

            // Read the plain text response from the Spring controller
            const data = await res.text();
            setResponse(data);
            
        } catch (error) {
            console.error('Submission Error:', error);
            setResponse(`Error: ${(error as Error).message}`);
        } finally {
            setIsLoading(false);
        }
    };

    // ... (rest of the form UI code)
    // You will render your form using the prompt state and handleSubmit function here.
    // ...
}