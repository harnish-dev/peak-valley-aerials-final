export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      admin_whitelist: {
        Row: {
          created_at: string
          email: string
          id: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          author_avatar: string | null
          author_bio: string | null
          author_name: string | null
          category: string | null
          content: string | null
          cover_image: string | null
          created_at: string
          excerpt: string | null
          featured: boolean | null
          id: string
          meta_description: string | null
          meta_title: string | null
          published: boolean | null
          published_at: string | null
          reading_time_minutes: number | null
          slug: string
          tags: Json | null
          title: string
          updated_at: string
        }
        Insert: {
          author_avatar?: string | null
          author_bio?: string | null
          author_name?: string | null
          category?: string | null
          content?: string | null
          cover_image?: string | null
          created_at?: string
          excerpt?: string | null
          featured?: boolean | null
          id?: string
          meta_description?: string | null
          meta_title?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time_minutes?: number | null
          slug: string
          tags?: Json | null
          title: string
          updated_at?: string
        }
        Update: {
          author_avatar?: string | null
          author_bio?: string | null
          author_name?: string | null
          category?: string | null
          content?: string | null
          cover_image?: string | null
          created_at?: string
          excerpt?: string | null
          featured?: boolean | null
          id?: string
          meta_description?: string | null
          meta_title?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time_minutes?: number | null
          slug?: string
          tags?: Json | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      client_projects: {
        Row: {
          client: string | null
          config: Json
          created_at: string
          date: string | null
          description: string | null
          id: string
          location: string | null
          name: string
          project_type: string | null
          slug: string
          updated_at: string
        }
        Insert: {
          client?: string | null
          config?: Json
          created_at?: string
          date?: string | null
          description?: string | null
          id?: string
          location?: string | null
          name: string
          project_type?: string | null
          slug: string
          updated_at?: string
        }
        Update: {
          client?: string | null
          config?: Json
          created_at?: string
          date?: string | null
          description?: string | null
          id?: string
          location?: string | null
          name?: string
          project_type?: string | null
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      contact_submissions: {
        Row: {
          admin_notes: string | null
          budget: string | null
          company: string | null
          created_at: string
          email: string
          form_source: string | null
          full_name: string
          id: string
          location: string | null
          phone: string | null
          project_details: string | null
          service: string | null
          status: string
          updated_at: string
        }
        Insert: {
          admin_notes?: string | null
          budget?: string | null
          company?: string | null
          created_at?: string
          email: string
          form_source?: string | null
          full_name: string
          id?: string
          location?: string | null
          phone?: string | null
          project_details?: string | null
          service?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          budget?: string | null
          company?: string | null
          created_at?: string
          email?: string
          form_source?: string | null
          full_name?: string
          id?: string
          location?: string | null
          phone?: string | null
          project_details?: string | null
          service?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      gallery_images: {
        Row: {
          alt: string | null
          caption: string | null
          category: string | null
          created_at: string
          id: string
          published: boolean | null
          sort_order: number | null
          updated_at: string
          url: string
        }
        Insert: {
          alt?: string | null
          caption?: string | null
          category?: string | null
          created_at?: string
          id?: string
          published?: boolean | null
          sort_order?: number | null
          updated_at?: string
          url: string
        }
        Update: {
          alt?: string | null
          caption?: string | null
          category?: string | null
          created_at?: string
          id?: string
          published?: boolean | null
          sort_order?: number | null
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      location_pages: {
        Row: {
          city: string
          city_description: string | null
          created_at: string
          description: string | null
          gallery_images: Json | null
          hero_image: string | null
          highlights: Json | null
          id: string
          meta_description: string | null
          meta_title: string | null
          neighborhoods: Json | null
          published: boolean | null
          region: string | null
          slug: string
          sort_order: number | null
          updated_at: string
        }
        Insert: {
          city: string
          city_description?: string | null
          created_at?: string
          description?: string | null
          gallery_images?: Json | null
          hero_image?: string | null
          highlights?: Json | null
          id?: string
          meta_description?: string | null
          meta_title?: string | null
          neighborhoods?: Json | null
          published?: boolean | null
          region?: string | null
          slug: string
          sort_order?: number | null
          updated_at?: string
        }
        Update: {
          city?: string
          city_description?: string | null
          created_at?: string
          description?: string | null
          gallery_images?: Json | null
          hero_image?: string | null
          highlights?: Json | null
          id?: string
          meta_description?: string | null
          meta_title?: string | null
          neighborhoods?: Json | null
          published?: boolean | null
          region?: string | null
          slug?: string
          sort_order?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          client_email: string | null
          created_at: string
          id: string
          message: string
          project_id: string | null
          read: boolean
          type: string
        }
        Insert: {
          client_email?: string | null
          created_at?: string
          id?: string
          message: string
          project_id?: string | null
          read?: boolean
          type: string
        }
        Update: {
          client_email?: string | null
          created_at?: string
          id?: string
          message?: string
          project_id?: string | null
          read?: boolean
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "client_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      page_content: {
        Row: {
          hero_heading: string | null
          hero_subheading: string | null
          id: string
          meta_description: string | null
          meta_title: string | null
          page_slug: string
          sections: Json
          updated_at: string
        }
        Insert: {
          hero_heading?: string | null
          hero_subheading?: string | null
          id?: string
          meta_description?: string | null
          meta_title?: string | null
          page_slug: string
          sections?: Json
          updated_at?: string
        }
        Update: {
          hero_heading?: string | null
          hero_subheading?: string | null
          id?: string
          meta_description?: string | null
          meta_title?: string | null
          page_slug?: string
          sections?: Json
          updated_at?: string
        }
        Relationships: []
      }
      portfolio_projects: {
        Row: {
          category: string | null
          cover_image: string | null
          created_at: string
          date: string | null
          description: string | null
          featured: boolean | null
          id: string
          images: Json | null
          location: string | null
          published: boolean | null
          slug: string
          tags: Json | null
          title: string
          updated_at: string
        }
        Insert: {
          category?: string | null
          cover_image?: string | null
          created_at?: string
          date?: string | null
          description?: string | null
          featured?: boolean | null
          id?: string
          images?: Json | null
          location?: string | null
          published?: boolean | null
          slug: string
          tags?: Json | null
          title: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          cover_image?: string | null
          created_at?: string
          date?: string | null
          description?: string | null
          featured?: boolean | null
          id?: string
          images?: Json | null
          location?: string | null
          published?: boolean | null
          slug?: string
          tags?: Json | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      project_allowed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          project_id: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          project_id: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          project_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_allowed_emails_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "client_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      service_pages: {
        Row: {
          content: string | null
          created_at: string
          description: string | null
          features: Json | null
          hero_image: string | null
          icon: string | null
          id: string
          meta_description: string | null
          meta_title: string | null
          published: boolean | null
          slug: string
          sort_order: number | null
          title: string
          updated_at: string
        }
        Insert: {
          content?: string | null
          created_at?: string
          description?: string | null
          features?: Json | null
          hero_image?: string | null
          icon?: string | null
          id?: string
          meta_description?: string | null
          meta_title?: string | null
          published?: boolean | null
          slug: string
          sort_order?: number | null
          title: string
          updated_at?: string
        }
        Update: {
          content?: string | null
          created_at?: string
          description?: string | null
          features?: Json | null
          hero_image?: string | null
          icon?: string | null
          id?: string
          meta_description?: string | null
          meta_title?: string | null
          published?: boolean | null
          slug?: string
          sort_order?: number | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      is_admin_by_whitelist: { Args: never; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
