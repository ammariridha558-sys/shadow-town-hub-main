import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Helper logging function
const logStep = (step: string, details?: any) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[DISCORD-GRANT-ROLE] ${step}${detailsStr}`);
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    logStep("Function started");

    const { discordUserId, tierLevel, orderId } = await req.json();
    
    if (!discordUserId || !tierLevel) {
      throw new Error("Missing required parameters: discordUserId and tierLevel");
    }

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

    logStep("Role mapping found", { tierLevel, roleId });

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
      const errorText = await response.text();
      throw new Error(`Discord API error: ${response.status} ${response.statusText} - ${errorText}`);
    }

    logStep("Role assigned successfully", { discordUserId, tierLevel });

    // Remove lower tier roles
    const tierOrder = ['tier0', 'tier1', 'tier2', 'tier3', 'tier4'];
    const currentTierIndex = tierOrder.indexOf(tierLevel);
    
    if (currentTierIndex !== -1) {
      const lowerTiers = tierOrder.slice(currentTierIndex + 1);
      
      for (const lowerTier of lowerTiers) {
        const lowerRoleId = roleMap[lowerTier];
        if (lowerRoleId) {
          try {
            const removeResponse = await fetch(
              `https://discord.com/api/v10/guilds/${guildId}/members/${discordUserId}/roles/${lowerRoleId}`,
              {
                method: 'DELETE',
                headers: {
                  'Authorization': `Bot ${botToken}`,
                },
              }
            );
            
            if (removeResponse.ok) {
              logStep("Lower tier role removed", { tier: lowerTier });
            }
          } catch (error) {
            logStep("Failed to remove lower tier role", { tier: lowerTier, error });
          }
        }
      }
    }

    // Log the grant in database if Supabase is available and orderId provided
    if (orderId) {
      try {
        const supabaseUrl = Deno.env.get("SUPABASE_URL");
        const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
        
        if (supabaseUrl && supabaseServiceKey) {
          const supabase = createClient(supabaseUrl, supabaseServiceKey, {
            auth: { persistSession: false }
          });

          await supabase.from("discord_grants").insert({
            order_id: orderId,
            discord_user_id: discordUserId,
            role_given: tierLevel,
            status: 'success',
            log: `Successfully granted ${tierLevel} role via manual API call`
          });

          logStep("Grant logged in database");
        }
      } catch (error) {
        logStep("Failed to log grant in database", error);
      }
    }

    return new Response(JSON.stringify({ 
      success: true, 
      message: `Successfully granted ${tierLevel} role to user ${discordUserId}` 
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    logStep("ERROR in discord-grant-role", { message: errorMessage });
    return new Response(JSON.stringify({ 
      success: false, 
      error: errorMessage 
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});