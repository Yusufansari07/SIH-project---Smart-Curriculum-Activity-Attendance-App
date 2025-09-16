
import { GoogleGenAI, Type } from "@google/genai";
import type { Student, Activity } from '../types';

const FAKE_API_KEY = "mock-api-key-for-development";

// In a real app, this would be process.env.API_KEY
// We are mocking it here for the prototype to run.
const ai = new GoogleGenAI({ apiKey: FAKE_API_KEY });


// Mock function to simulate Gemini API call
const mockGenerateContent = async (prompt: string): Promise<{ text: string }> => {
    console.log("Mock Gemini API Call with prompt:", prompt);
    const mockActivities: Activity[] = [
        {
            title: "Solve Algorithmic Puzzles",
            description: "Practice problem-solving on platforms like LeetCode or HackerRank, focusing on data structures.",
            category: "Skill Building",
            icon: "Code"
        },
        {
            title: "Build a Mini-Project",
            description: "Start a small personal project, like a command-line tool or a simple web app, to apply your coding skills.",
            category: "Skill Building",
            icon: "Rocket"
        },
        {
            title: "Plan Your Next 3 Months",
            description: "Outline key skills to learn and projects to complete in the next quarter to move closer to your career goals.",
            category: "Goal Setting",
            icon: "Target"
        },
        {
            title: "Research Space-Tech Internships",
            description: "Identify 3-5 space-tech companies and research their internship programs, requirements, and application timelines.",
            category: "Career Prep",
            icon: "Briefcase"
        }
    ];

    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
    return { text: JSON.stringify(mockActivities) };
};


export const generateActivities = async (student: Student): Promise<Activity[]> => {
  const prompt = `
    Based on the following student profile, generate 4 diverse and actionable tasks they can perform during a free period at school. The tasks should align with their interests, strengths, and career goals.

    Student Profile:
    - Interests: ${student.interests.join(', ')}
    - Strengths: ${student.strengths.join(', ')}
    - Career Goals: ${student.careerGoals.join(', ')}

    Return the tasks as a JSON array. Each object in the array must follow this exact structure:
    {
      "title": "A short, engaging title for the task.",
      "description": "A one-sentence description of the task.",
      "category": "One of: 'Skill Building', 'Goal Setting', 'Career Prep', 'Assignments', or 'Creative'.",
      "icon": "One of: 'Code', 'Rocket', 'Target', 'Briefcase', 'BookOpen', 'Palette', 'Clipboard'"
    }
  `;

  try {
     // In a real app with a valid API key, you would use this:
     /*
     const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        title: { type: Type.STRING },
                        description: { type: Type.STRING },
                        category: { type: Type.STRING },
                        icon: { type: Type.STRING },
                    },
                    required: ["title", "description", "category", "icon"],
                },
            },
        },
    });
    const result = JSON.parse(response.text);
    return result;
    */

    // For this prototype, we use the mock function
    const response = await mockGenerateContent(prompt);
    const activities = JSON.parse(response.text) as Activity[];
    return activities;

  } catch (error) {
    console.error("Error generating activities:", error);
    return [];
  }
};
