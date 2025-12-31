import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { getTemplateById } from "../../config/flyer-templates";

// Initialize Gemini API
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, keywords, eventDetails, style, aspectRatio, templateId } = body;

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
    let message = "";

    // Check if a template is being used
    const template = templateId ? getTemplateById(templateId) : null;

    if (template) {
      // Use Nano Banana Pro optimized prompt structure: Subject + Composition + Action + Setting + Style + Editing Instructions
      const { promptStructure } = template;

      // Replace placeholders in template with actual user data
      const subject = promptStructure.subject.replace(/\[.*?\]/g, (match) => {
        // Simple placeholder replacement - can be enhanced
        return title;
      });

      message = `${subject}

COMPOSITION: ${promptStructure.composition}

ACTION & ENERGY: ${promptStructure.action}

SETTING & ENVIRONMENT: ${promptStructure.setting}

VISUAL STYLE: ${promptStructure.style}

CONTENT TO INCLUDE:
Title: ${title}
${keywords ? `Keywords/Topics: ${keywords}` : ""}
${eventDetails ? `Event Details:\n${eventDetails}` : ""}

TECHNICAL REQUIREMENTS: ${promptStructure.editingInstructions}

Create a professional, high-quality flyer that follows this structure precisely, ensuring all text is perfectly legible and the design is print-ready at 300 DPI.`;
    } else {
      // Fallback to basic prompt if no template selected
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

      message = `Create a professional flyer design with the following specifications:

SUBJECT: Professional flyer featuring clear, legible text

COMPOSITION: Well-organized layout with visual hierarchy, title prominently displayed, content sections clearly separated

CONTENT:
Title: ${title}
${keywords ? `Keywords/Topics: ${keywords}` : ""}
${eventDetails ? `Event Details:\n${eventDetails}` : ""}

VISUAL STYLE: ${styleDescriptions[style] || "modern and professional"}
FORMAT: ${aspectRatioDescriptions[aspectRatio] || "standard"}

TECHNICAL REQUIREMENTS: Ensure all text is perfectly legible with high contrast, professional print-ready quality at 300 DPI, eye-catching and aesthetically pleasing design with appropriate colors, typography, and visual hierarchy.`;
    }

    console.log("Generating flyer with prompt:", message);

    // Create chat with image generation model
    const chat = ai.chats.create({
      model: "gemini-3-pro-image-preview",
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    // Send message to generate flyer
    const response = await chat.sendMessage({ message });

    // Extract image data from response
    let imageBase64 = null;
    let responseText = "";

    for (const part of response.candidates[0].content.parts) {
      if (part.text) {
        responseText += part.text;
      } else if (part.inlineData) {
        imageBase64 = part.inlineData.data;
      }
    }

    if (!imageBase64) {
      return NextResponse.json(
        { error: "No image was generated. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      imageUrl: `data:image/png;base64,${imageBase64}`,
      description: responseText,
      prompt: message,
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
