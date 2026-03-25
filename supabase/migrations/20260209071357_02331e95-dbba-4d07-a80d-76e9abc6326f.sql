-- Add CHECK constraint for content_value length (50KB max)
-- Using a validation trigger instead of CHECK constraint for better compatibility

CREATE OR REPLACE FUNCTION public.validate_content_value_length()
RETURNS TRIGGER AS $$
BEGIN
    IF length(NEW.content_value) > 50000 THEN
        RAISE EXCEPTION 'content_value exceeds maximum length of 50000 characters';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Create trigger for INSERT and UPDATE operations
DROP TRIGGER IF EXISTS validate_content_value_on_insert ON public.site_content;
DROP TRIGGER IF EXISTS validate_content_value_on_update ON public.site_content;

CREATE TRIGGER validate_content_value_on_insert
    BEFORE INSERT ON public.site_content
    FOR EACH ROW
    EXECUTE FUNCTION public.validate_content_value_length();

CREATE TRIGGER validate_content_value_on_update
    BEFORE UPDATE ON public.site_content
    FOR EACH ROW
    EXECUTE FUNCTION public.validate_content_value_length();