ALTER TABLE Users ADD CONSTRAINT email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$');
ALTER TABLE Applications ADD CONSTRAINT app_name_length CHECK (char_length(name) > 0);
ALTER TABLE Components ADD CONSTRAINT component_name_length CHECK (char_length(name) > 0);
ALTER TABLE Templates ADD CONSTRAINT template_name_length CHECK (char_length(name) > 0);
ALTER TABLE Workflows ADD CONSTRAINT workflow_name_length CHECK (char_length(name) > 0);