import { GoogleGenAI } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';

const apiKey = process.env.GEMINI_API_KEY;

export async function POST(req: NextRequest) {
  if (!apiKey) {
    return NextResponse.json({ error: 'GEMINI_API_KEY is missing' }, { status: 500 });
  }

  const ai = new GoogleGenAI({ apiKey });
  const body = await req.json();
  const { type, payload } = body;

  try {
    let responseText = '';

    if (type === 'logline') {
      const { title, genre, language } = payload;
      const prompt = `You are a master screenwriter. Given the movie title "${title}" and genre "${genre}", generate a compelling, high-concept logline (1-2 sentences). Return ONLY a JSON object: {"logline": "The generated logline..."}. Write the logline in ${language || 'English'}.`;
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
            responseMimeType: 'application/json'
        }
      });
      responseText = response.text || '{"logline": ""}';
    } else if (type === 'story') {
      const { title, logline, genre, language } = payload;
      const prompt = `You are a master screenwriter. Write a detailed 3-act story summary based on the movie title "${title}" and logline "${logline}" (Genre: ${genre}). Respond ONLY with a valid JSON object: {"story": "The generated story summary..."}. Write the story in ${language || 'English'}.`;
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
            responseMimeType: 'application/json'
        }
      });
      responseText = response.text || '{"story": ""}';
    } else if (type === 'extract-scenes') {
      const { story, genre, language } = payload;
      const prompt = `You are an expert movie director. Break down the following story into a series of cinematic scenes.
Story: "${story}"
Genre: ${genre}

Return ONLY a valid JSON array of objects representing the scenes in order. Schema for each object:
[
  {
    "act": 1, // Number 1, 2, or 3
    "setting": "INT. OR EXT. LOCATION - DAY/NIGHT",
    "storyBeat": "A brief description of what happens in this scene."
  }
]
The "setting" MUST be in English. The "storyBeat" should be written in ${language || 'English'}.`;
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
            responseMimeType: 'application/json'
        }
      });
      responseText = response.text || "[]";
    } else if (type === 'persona') {
      const { name, baseDescription, genre, style, language, aspectRatio } = payload;
      const prompt = `You are an expert movie character designer and prompt engineer.
Create a highly detailed persona for a character named "${name}".
Base description: "${baseDescription}"
Movie Genre: ${genre}
Visual Style: ${style}

Respond with ONLY a valid JSON object matching this schema. The "role" and "description" should be written in ${language || 'English'}, while the "appearancePrompt" MUST remain in English so it can be used with image generators.
{
  "role": "Brief character role (e.g. Lead Protagonist, Antagonist, etc.)",
  "description": "Expanded, deep character description including personality and backstory.",
  "appearancePrompt": "A highly detailed visual prompt for an image generator (like Midjourney). MUST explicitly start with the exact Visual Style: \\"${style}\\". Include facial features, clothing, cinematic lighting, and camera angle. End the prompt with the aspect ratio parameter: --ar ${aspectRatio || '16:9'}."
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
            responseMimeType: 'application/json'
        }
      });
      responseText = response.text || "{}";
    } else if (type === 'extract-characters') {
      const { logline, genre, language } = payload;
      const prompt = `You are an expert movie casting director and script analyst.
Based on the following movie logline and genre, extract a list of 3 to 5 necessary primary and secondary characters needed for the story.
Logline: "${logline}"
Genre: ${genre}

Respond ONLY with a valid JSON array of objects matching this schema. The "role" and "description" should be written in ${language || 'English'}, while the "appearancePrompt" MUST remain in English:
[
  {
    "name": "Character Name",
    "role": "e.g. Lead Protagonist, Main Antagonist, Mentor, Sidekick",
    "description": "Brief backstory, personality, and motivation.",
    "appearancePrompt": "Detailed visual prompt for an image generator."
  }
]`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
            responseMimeType: 'application/json'
        }
      });
      responseText = response.text || "[]";
    } else if (type === 'scene') {
      const { storyBeat, act, sequence, setting, projectLogline, projectStyle, charactersInfo, language, aspectRatio } = payload;
      const prompt = `You are a visionary senior storyteller, master animator, and elite visual designer.
Write a scene based on the following details. Your goal is to create highly dynamic, emotionally resonant, and visually striking scenes with clear kinetic motion and interactivity.

Movie Logline: ${projectLogline}
Visual Style: ${projectStyle}
Characters in project: ${charactersInfo}

Scene Context:
Act: ${act}, Sequence: ${sequence}
Setting: ${setting}
Story Beat: "${storyBeat}"

Generate the scene details. Respond ONLY with a valid JSON object matching this schema. The "description", "dialogue", and "narration" should be written in ${language || 'English'}, while the "imagePrompt" and "videoPrompt" MUST remain in English so they can be used with image/video generators.
{
  "description": "Vivid, cinematic description of the action, environment, and character interaction. Write it like a screenplay action line but focus on intense visual storytelling and emotion.",
  "dialogue": "Character spoken dialogue. If none, leave empty string.",
  "narration": "Voiceover, or context monologue. If none, leave empty string.",
  "imagePrompt": "An elite, masterfully crafted Midjourney/Stable Diffusion prompt. COMPULSORY: You MUST start the prompt EXACTLY with the Visual Style: \\"${projectStyle}\\". Describe the characters in a highly dynamic, active pose or intense interaction. Describe specific interactions between characters (e.g., 'intense dialogue exchange', 'brutal physical confrontation', 'shared knowing glance'). Specify highly specific camera angles (e.g., 'low angle shot', 'dutch angle', 'over-the-shoulder'), vivid and complex cinematic lighting (e.g., 'volumetric lighting', 'rim lighting', 'chiaroscuro', 'neon highlights'), depth of field, particle effects, and extremely rich, texturally dense environmental details (e.g., 'wet asphalt reflecting neon', 'dust motes dancing in sunbeams', 'overgrown cybernetic ruins'). The image must feel alive, emotionally resonant, and frozen mid-action. End the prompt exactly with the aspect ratio parameter: --ar ${aspectRatio || '16:9'}.",
  "videoPrompt": "An elite prompt for an AI video model (like Runway Gen-2, Sora, Kling, or Minimax) to animate the generated image. MUST explicitly start with the exact Visual Style: \\"${projectStyle}\\". Focus intensely on physics, kinetics, and temporal changes. Describe specific camera movements (e.g., aggressive tracking shot, parallax push-in, handheld shake), character micro-expressions, hair/cloth physics reacting to wind/movement, dynamic lighting shifts, and environmental VFX (e.g., swirling dust, splashing water, sparks). Make the motion feel highly interactive, fluid, and cinematic."
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
            responseMimeType: 'application/json'
        }
      });
      responseText = response.text || "{}";
    } else {
      return NextResponse.json({ error: 'Invalid generation type' }, { status: 400 });
    }

    const data = JSON.parse(responseText);
    return NextResponse.json(data);
  } catch (error: any) {
    console.error('Generation Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to generate content' }, { status: 500 });
  }
}
