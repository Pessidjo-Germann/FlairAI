import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, keywords, eventDetails, style, aspectRatio } = body;

    // Validate required fields
    if (!title) {
      return NextResponse.json(
        { error: "Title is required" },
        { status: 400 }
      );
    }

    // Check if API key is configured
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY not configured. Please add it to .env.local" },
        { status: 500 }
      );
    }

    // Build the prompt for image generation
    const styleDescriptions: Record<string, string> = {
      modern: "modern, sleek, contemporary design with bold typography and vibrant colors",
      minimal: "minimalist, clean, simple design with plenty of white space and subtle colors",
      vibrant: "vibrant, colorful, energetic design with bold colors and dynamic layouts",
      professional: "professional, corporate, business-like design with elegant typography",
      creative: "creative, artistic, unique design with unconventional layouts and colors",
      elegant: "elegant, sophisticated, luxurious design with refined typography and muted colors",
    };

    const aspectRatioDescriptions: Record<string, string> = {
      "1:1": "square format (1:1 aspect ratio)",
      "3:4": "portrait format (3:4 aspect ratio)",
      "4:3": "landscape format (4:3 aspect ratio)",
      "9:16": "vertical story format (9:16 aspect ratio)",
      "16:9": "wide horizontal format (16:9 aspect ratio)",
    };

    const prompt = `Create a professional flyer design with the following specifications:

Title: ${title}
${keywords ? `Keywords/Topics: ${keywords}` : ""}
${eventDetails ? `Event Details: ${eventDetails}` : ""}

Style: ${styleDescriptions[style] || "modern and professional"}
Format: ${aspectRatioDescriptions[aspectRatio] || "standard"}

The flyer should be eye-catching, well-designed, and include all the provided information in an aesthetically pleasing layout. Use appropriate colors, typography, and visual hierarchy.`;

    console.log("Generating flyer with prompt:", prompt);

    // Use Imagen 3 model (Nano Banana Pro) for image generation
    const model = genAI.getGenerativeModel({
      model: "imagen-3.0-generate-001" // Nano Banana Pro model
    });

    // Generate image
    const result = await model.generateContent({
      contents: [{
        role: "user",
        parts: [{
          text: prompt
        }]
      }],
      generationConfig: {
        // Add any specific generation config here
        temperature: 0.7,
      }
    });

    const response = result.response;

    // Extract image data
    // Note: The actual response format may vary based on the Gemini API
    // This is a placeholder implementation
    const imageData = response.text(); // This might need adjustment based on actual API response

    return NextResponse.json({
      success: true,
      imageUrl: imageData, // Or base64 data, depending on the API response
      prompt: prompt,
    });

  } catch (error: any) {
    console.error("Error generating flyer:", error);
    return NextResponse.json(
      {
        error: "Failed to generate flyer",
        details: error.message
      },
      { status: 500 }
    );
  }
}
