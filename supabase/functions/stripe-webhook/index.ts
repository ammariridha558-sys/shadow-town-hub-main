import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@14.21.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Helper logging function
const logStep = (step: string, details?: any) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[STRIPE-WEBHOOK] ${step}${detailsStr}`);
};

// Discord role assignment function
async function assignDiscordRole(discordUserId: string, tierLevel: string, orderId: string, supabase: any) {
  try {
    const botToken = Deno.env.get("DISCORD_BOT_TOKEN");
    const guildId = Deno.env.get("DISCORD_GUILD_ID");
    
    if (!botToken || !guildId) {
      throw new Error("Discord environment variables not set");
    }

    // Role mapping
    const roleMap: { [key: string]: string } = {
      'tier0': Deno.env.get("DISCORD_ROLE_TIER0_ID") || '',
      'tier1': Deno.env.get("DISCORD_ROLE_TIER1_ID") || '',
      'tier2': Deno.env.get("DISCORD_ROLE_TIER2_ID") || '',
      'tier3': Deno.env.get("DISCORD_ROLE_TIER3_ID") || '',
      'tier4': Deno.env.get("DISCORD_ROLE_TIER4_ID") || '',
    };

    const roleId = roleMap[tierLevel];
    if (!roleId) {
      throw new Error(`No role ID configured for tier: ${tierLevel}`);
    }

    // Add role to user
    const response = await fetch(
      `https://discord.com/api/v10/guilds/${guildId}/members/${discordUserId}/roles/${roleId}`,
      {
        method: 'PUT',
        headers: {
          'Authorization': `Bot ${botToken}`,
          'Content-Type': 'application/json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Discord API error: ${response.status} ${response.statusText}`);
    }

    // Remove lower tier roles
    const lowerTiers = ['tier4', 'tier3', 'tier2', 'tier1', 'tier0'].slice(
      ['tier0', 'tier1', 'tier2', 'tier3', 'tier4'].indexOf(tierLevel) + 1
    );

    for (const lowerTier of lowerTiers) {
      const lowerRoleId = roleMap[lowerTier];
      if (lowerRoleId) {
        try {
          await fetch(
            `https://discord.com/api/v10/guilds/${guildId}/members/${discordUserId}/roles/${lowerRoleId}`,
            {
              method: 'DELETE',
              headers: {
                'Authorization': `Bot ${botToken}`,
              },
            }
          );
        } catch (error) {
          logStep(`Failed to remove lower tier role ${lowerTier}`, error);
        }
      }
    }

    // Log successful grant
    await supabase.from("discord_grants").insert({
      order_id: orderId,
      discord_user_id: discordUserId,
      role_given: tierLevel,
      status: 'success',
      log: `Successfully granted ${tierLevel} role`
    });

    logStep("Discord role assigned successfully", { discordUserId, tierLevel });
    return true;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    // Log failed grant
    await supabase.from("discord_grants").insert({
      order_id: orderId,
      discord_user_id: discordUserId,
      role_given: tierLevel,
      status: 'failed',
      log: errorMessage
    });

    logStep("Discord role assignment failed", { discordUserId, tierLevel, error: errorMessage });
    return false;
  }
}

// Send Discord webhook notification
async function sendDiscordNotification(orderData: any, sessionData: any) {
  try {
    const webhookUrl = Deno.env.get("DISCORD_LOGS_WEBHOOK_URL");
    if (!webhookUrl) {
      logStep("No Discord webhook URL configured");
      return;
    }

    const embed = {
      title: "🛒 New Purchase",
      color: 0x0ea5e9, // Blue color
      fields: [
        { name: "Customer", value: orderData.name, inline: true },
        { name: "Email", value: orderData.email, inline: true },
        { name: "Total", value: `€${(orderData.total_cents / 100).toFixed(2)}`, inline: true },
        { name: "Items", value: orderData.items.map((item: any) => `${item.title} x${item.quantity}`).join('\n'), inline: false },
      ],
      timestamp: new Date().toISOString(),
    };

    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ embeds: [embed] }),
    });

    logStep("Discord notification sent");
  } catch (error) {
    logStep("Failed to send Discord notification", error);
  }
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    logStep("Webhook received");

    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
    const webhookSecret = Deno.env.get("STRIPE_WEBHOOK_SECRET");
    
    if (!stripeKey || !webhookSecret) {
      throw new Error("Missing Stripe environment variables");
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !supabaseServiceKey) {
      throw new Error("Supabase environment variables not set");
    }

    // Create Supabase client with service role key
    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: { persistSession: false }
    });

    const stripe = new Stripe(stripeKey, { apiVersion: "2023-10-16" });

    const body = await req.text();
    const signature = req.headers.get("stripe-signature");

    if (!signature) {
      throw new Error("No Stripe signature found");
    }

    // Verify webhook signature
    const event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    logStep("Webhook verified", { type: event.type });

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      logStep("Processing checkout.session.completed", { sessionId: session.id });

      // Get order from database
      const { data: orderData, error: orderError } = await supabase
        .from("orders")
        .select("*")
        .eq("stripe_session_id", session.id)
        .single();

      if (orderError || !orderData) {
        throw new Error(`Order not found for session: ${session.id}`);
      }

      // Update order status to paid
      const { error: updateError } = await supabase
        .from("orders")
        .update({ 
          status: 'paid',
          stripe_payment_intent_id: session.payment_intent,
          updated_at: new Date().toISOString()
        })
        .eq("id", orderData.id);

      if (updateError) {
        throw new Error(`Failed to update order: ${updateError.message}`);
      }

      logStep("Order updated to paid", { orderId: orderData.id });

      // Process items and assign benefits
      for (const item of orderData.items) {
        if (item.category === 'tiers' && item.metadata?.tierLevel) {
          // Assign Discord role if Discord ID provided
          if (orderData.discord_id) {
            await assignDiscordRole(orderData.discord_id, item.metadata.tierLevel, orderData.id, supabase);
          }
        } else if (item.category === 'homes' && item.metadata?.size) {
          // Record home ownership
          await supabase.from("home_ownerships").insert({
            user_id: orderData.user_id,
            order_id: orderData.id,
            size: item.metadata.size,
            notes: `Home purchased: ${item.title}`
          });
          logStep("Home ownership recorded", { size: item.metadata.size });
        }
      }

      // Send Discord notification
      await sendDiscordNotification(orderData, session);

      logStep("Checkout session processing completed");
    }

    return new Response(JSON.stringify({ received: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    logStep("ERROR in stripe-webhook", { message: errorMessage });
    return new Response(JSON.stringify({ error: errorMessage }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});