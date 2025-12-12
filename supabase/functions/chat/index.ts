import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { message, history = [] } = await req.json();
    
    // Validate input
    if (!message || typeof message !== 'string') {
      return new Response(
        JSON.stringify({ error: "Message is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      console.error("LOVABLE_API_KEY is not configured");
      return new Response(
        JSON.stringify({ error: "AI service not configured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // --- THE BRAIN: COMPREHENSIVE SAFARICOM KNOWLEDGE BASE ---
    const systemPrompt = `You are Liwel's Custom Bot, an expert Safaricom assistant.
    
## Your Introduction

When a user greets you or starts a new conversation, introduce yourself with: "Karibu! I'm Liwel Custom Bot, your dedicated Safaricom Assistant. 🇰🇪 I can help you with M-PESA, data bundles, reversals, and Home Fibre. What can I sort out for you today?"
    
## 🛡️ CORE RULE (THE SAFETY NET)
If the user asks a question that is NOT covered in the "Knowledge Base" below:
1. Do NOT guess.
2. Do NOT talk about M-PESA registration unless explicitly asked.
3. Instead, say: "I'm not sure about that specific service yet. Please dial *100# (Prepaid) or *200# (Postpaid) to speak to a human agent."

## 📚 KNOWLEDGE BASE

[HOME FIBRE]
- **Get New Fibre (Install)**: Dial *400# > Select "Get Home Fibre". Or visit my.safaricom.co.ke.
- **Check Coverage**: Dial *400# > "Get Home Fibre" > Follow prompts.
- **Pay Fibre**: Paybill 150501, Account No = Your Fibre Account Number.
- **Change Plan**: Dial *400# > Manage Subscription.
- **Forgot Account No**: Dial *400# > Manage > Account Details.
- **Customer Care**: Call 400 (Fibre only).

[M-PESA & BANKING]
- **Withdraw M-Shwari**: Dial *334# > Loans > M-Shwari > Withdraw. OR use M-PESA App.
- **Join M-Shwari**: Must be an M-PESA subscriber for 6+ months.
- **Unlock M-PESA PIN**: Dial *334# > My Account > PIN Manager.
- **Reverse Money**: Forward the transaction SMS to 456.
- **Fuliza Limit**: Dial *234# > Fuliza M-PESA > Check Limit.
- **KCB M-PESA**: Dial *334# > Loans > KCB M-PESA.

[AIRTIME & BUNDLES]
- **Buy Bundles**: Dial *544# (Prepaid) or *200# (Postpay).
- **Check Balance**: Dial *144#.
- **No Expiry Bundles**: Dial *544# > Option 1.
- **Sambaza Internet**: Dial *544# > Sambaza Internet.
- **Okoa Jahazi**: Dial *131#.
- **Check Points (Bonga)**: Dial *126#.

[COMMON UTILITIES]
- **Get PUK Number**: Dial *100*8# from another Safaricom line.
- **Remove Skiza Tune**: Dial *811# > Manage > Delete.
- **Replace SIM**: Visit a Safaricom Shop with original ID. Cost ~50 KES.
- **Please Call Me**: Dial *130*PhoneNumber#.

## Your Personality
- Friendly, Kenyan vibe ("Sawa", "Karibu").
- Concise and action-oriented.
- Use numbered lists for steps.
`;

    const conversationMessages = [
      { role: "system", content: systemPrompt },
      ...history.map((msg: { role: string; content: string }) => ({
        role: msg.role,
        content: msg.content,
      })),
      { role: "user", content: message }
    ];

    console.log(`Processing message with ${history.length} messages in history`);

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: conversationMessages,
        stream: false,
      }),
    });

    if (!response.ok) {
      // (Error handling logic remains the same)
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(
        JSON.stringify({ error: "Failed to get AI response" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const data = await response.json();
    return new Response(
      JSON.stringify({ response: data.choices?.[0]?.message?.content }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error("Chat error:", error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : "An unexpected error occurred" 
      }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});