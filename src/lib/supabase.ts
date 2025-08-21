// Placeholder Supabase client for development
// This will be replaced with actual Supabase integration

interface SupabaseResponse<T = any> {
  data?: T;
  error?: Error | null;
}

const mockSupabase = {
  auth: {
    signInWithOAuth: async (options: any): Promise<SupabaseResponse> => {
      console.log('Mock Discord OAuth:', options);
      return { data: { url: 'https://discord.com/api/oauth2/authorize' }, error: null };
    }
  },
  functions: {
    invoke: async (functionName: string, options: any): Promise<SupabaseResponse> => {
      console.log(`Mock function call: ${functionName}`, options);
      
      if (functionName === 'create-checkout') {
        // Simulate Stripe checkout session creation
        const sessionUrl = `https://checkout.stripe.com/pay/mock-session-${Date.now()}`;
        return { 
          data: { url: sessionUrl }, 
          error: null 
        };
      }
      
      return { data: null, error: new Error('Function not implemented') };
    }
  }
};

export const supabase = mockSupabase;