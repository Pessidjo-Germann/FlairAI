import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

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

    let prompt = "";

    switch (action) {
      case "enhance":
        prompt = "Enhance this image by improving its quality, sharpness, colors, and overall visual appeal. Make it look professional and vibrant while maintaining natural appearance.";
        break;
      case "remove-bg":
        prompt = "Remove the background from this image completely, leaving only the main subject with a transparent background.";
        break;
      case "remove-object":
        prompt = "Remove unwanted objects from this image while intelligently filling in the background to make it look natural and seamless.";
        break;
      case "custom":
        if (!customPrompt || customPrompt.trim() === "") {
          return NextResponse.json(
            { error: "Custom prompt is required when using custom action" },
            { status: 400 }
          );
        }
        prompt = customPrompt;
        break;
      default:
        return NextResponse.json(
          { error: "Invalid action. Supported: enhance, remove-bg, remove-object, custom" },
          { status: 400 }
        );
    }

    console.log(`Processing image with action: ${action}`);

    // Use Imagen 3 Edit model for image editing
    const model = genAI.getGenerativeModel({
      model: "imagen-3.0-capability-001" // Imagen 3 for image editing
    });

    // Process image with AI
    // Note: This is a placeholder - actual implementation depends on Gemini API's image editing capabilities
    const result = await model.generateContent({
      contents: [{
        role: "user",
        parts: [
          {
            text: prompt
          },
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: image.split(",")[1] // Remove data:image/jpeg;base64, prefix
            }
          }
        ]
      }],
      generationConfig: {
        temperature: 0.4,
      }
    });

    const response = result.response;
    const processedImage = response.text();

    return NextResponse.json({
      success: true,
      processedImage: processedImage,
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
