import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini API
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { image, action, prompt: customPrompt } = body;

    // Validate required fields
    if (!image) {
      return NextResponse.json(
        { error: "Image data is required" },
        { status: 400 }
      );
    }

    if (!action) {
      return NextResponse.json(
        { error: "Action is required (enhance, remove-bg, remove-object, custom)" },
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

    let promptText = "";

    switch (action) {
      case "enhance":
        promptText = "Enhance this image by improving its quality, sharpness, colors, and overall visual appeal. Make it look professional and vibrant while maintaining natural appearance.";
        break;
      case "remove-bg":
        promptText = "Remove the background from this image completely, leaving only the main subject with a transparent background.";
        break;
      case "remove-object":
        promptText = "Remove unwanted objects from this image while intelligently filling in the background to make it look natural and seamless.";
        break;
      case "custom":
        if (!customPrompt || customPrompt.trim() === "") {
          return NextResponse.json(
            { error: "Custom prompt is required when using custom action" },
            { status: 400 }
          );
        }
        promptText = customPrompt;
        break;
      default:
        return NextResponse.json(
          { error: "Invalid action. Supported: enhance, remove-bg, remove-object, custom" },
          { status: 400 }
        );
    }

    console.log(`Processing image with action: ${action}, prompt: ${promptText}`);

    // Extract base64 data from data URL
    const base64Data = image.split(",")[1];

    // Create chat with image generation/editing model
    const chat = ai.chats.create({
      model: "gemini-3-pro-image-preview",
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    // Build message with image and prompt
    const message = {
      message: promptText,
      media: [
        {
          mimeType: "image/jpeg",
          data: base64Data,
        },
      ],
    };

    // Send message to process image
    const response = await chat.sendMessage(message);

    // Extract processed image data from response
    let processedImageBase64 = null;
    let responseText = "";

    for (const part of response.candidates[0].content.parts) {
      if (part.text) {
        responseText += part.text;
      } else if (part.inlineData) {
        processedImageBase64 = part.inlineData.data;
      }
    }

    if (!processedImageBase64) {
      return NextResponse.json(
        { error: "No processed image was returned. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      processedImage: `data:image/png;base64,${processedImageBase64}`,
      description: responseText,
      action: action,
    });

  } catch (error: any) {
    console.error("Error processing image:", error);
    return NextResponse.json(
      {
        error: "Failed to process image",
        details: error.message
      },
      { status: 500 }
    );
  }
}
